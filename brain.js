/* VeloBot custom response engine — runs in the browser, with no model download or API. */
(() => {
  const patterns = {
    greeting: /\b(hi|hello|hey|yo|good morning|good evening|what's up)\b/i,
    identity: /\b(who are you|what are you|your name|what is velobot)\b/i,
    capability: /\b(what can you do|help me|your features|capabilities)\b/i,
    thanks: /\b(thanks|thank you|thx)\b/i,
    goodbye: /\b(bye|goodbye|see you)\b/i,
    weather: /\b(weather|forecast|temperature outside)\b/i,
    time: /\b(what time|current time|today's date|what date)\b/i,
    math: /(?:\bwhat is\b|\bcalculate\b|\bsolve\b)\s+([\d().+*/%\-\s]+)$/i,
    definition: /\b(what is|what are|define|explain)\s+(.+?)[?!.]*$/i,
    website: /\b(make|build|create|code|design)\b.*\b(website|web page|webpage|landing page|portfolio|site)\b/i,
    game: /\b(make|build|create|code)\b.*\b(game|小游戏|platformer|clicker)\b/i,
    code: /\b(code|javascript|html|css|python|programming|bug|error)\b/i,
    study: /\b(homework|study|learn|school|math problem|essay)\b/i,
    feelings: /\b(stressed|upset|sad|nervous|worried|overwhelmed)\b/i
  };

  const knowledge = [
    { keys: ['photosynthesis'], answer: 'Photosynthesis is how plants, algae, and some bacteria use light energy to turn carbon dioxide and water into energy-rich sugars. Oxygen is released as a by-product.' },
    { keys: ['gravity'], answer: 'Gravity is the attraction between objects with mass. On Earth, it pulls objects toward the planet’s center and gives them weight.' },
    { keys: ['mitochondria'], answer: 'Mitochondria are structures in many cells that help release usable energy from food. They are often described as the cell’s energy-producing centers.' },
    { keys: ['atom'], answer: 'An atom is a basic unit of matter. It has a nucleus containing protons and usually neutrons, with electrons occupying the space around it.' },
    { keys: ['javascript'], answer: 'JavaScript is a programming language commonly used to make websites interactive. It can also run on servers and power apps, tools, and games.' },
    { keys: ['html'], answer: 'HTML (HyperText Markup Language) provides the structure and content of a web page. CSS controls its appearance, and JavaScript adds behavior.' },
    { keys: ['css'], answer: 'CSS (Cascading Style Sheets) controls how web content looks: layout, colors, spacing, typography, and responsive behavior.' },
    { keys: ['internet', 'world wide web'], answer: 'The internet is a global network of connected devices. The web is one service that runs on it, using browsers, websites, and links.' },
    { keys: ['artificial intelligence', ' ai '], answer: 'Artificial intelligence is a broad field focused on systems that perform tasks associated with human intelligence, such as recognizing patterns, understanding language, or making predictions.' },
    { keys: ['water cycle'], answer: 'The water cycle describes how water moves through the environment: evaporation, condensation into clouds, precipitation, and collection or runoff.' },
    { keys: ['democracy'], answer: 'A democracy is a system of government in which people have a role in choosing leaders or making decisions, often through elections and representative institutions.' },
    { keys: ['newton', 'laws of motion'], answer: 'Newton’s three laws describe motion: objects resist changes in motion; net force causes acceleration (F = ma); and forces come in equal-and-opposite pairs.' }
  ];

  function safeMath(expr) {
    if (!expr || !/^[\d().+*/%\-\s]+$/.test(expr)) return null;
    try {
      const value = Function('"use strict";return (' + expr + ')')();
      return Number.isFinite(value) ? String(Number(value.toFixed(8))) : null;
    } catch { return null; }
  }

  function makeWebsite(prompt) {
    const title = (prompt.match(/(?:called|named|for)\s+["']?([\w -]{2,35})/i)?.[1] || 'My Website').trim();
    return 'Here is a starter website you can save as index.html. It is a single-file template you can customize.\n\n' +
`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;background:#0b0e12;color:#f4f6f8}
header{padding:22px 8%;display:flex;justify-content:space-between;border-bottom:1px solid #ffffff20}
main{max-width:900px;margin:12vh auto;padding:24px}
h1{font-size:clamp(40px,8vw,72px);margin:0 0 16px;letter-spacing:-3px}
p{color:#b8c2ce;line-height:1.7;max-width:620px}
a.button{display:inline-block;margin-top:18px;padding:13px 18px;background:#edf3fa;color:#10151b;text-decoration:none;border-radius:10px;font-weight:bold}
footer{padding:24px 8%;color:#8793a1;border-top:1px solid #ffffff20}
</style></head>
<body><header><strong>${title}</strong><span>Home　 About　 Contact</span></header>
<main><h1>Make something great.</h1><p>Replace this text with your own introduction. Add sections, images, and links to make this site yours.</p><a class="button" href="#about">Explore</a><section id="about"><h2>About</h2><p>Tell visitors what this project is about.</p></section></main>
<footer>© 2026 ${title}</footer></body></html>`;
  }

  function makeGame() {
    return 'Here is a small playable click game. Save it as game.html and open it in a browser.\n\n' +
`<!doctype html><html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tap Challenge</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0c1016;color:white;font:18px Arial}.card{text-align:center;background:#171e28;padding:32px;border-radius:20px;width:min(90%,420px)}button{padding:16px 24px;border:0;border-radius:12px;font-size:18px;background:#eaf2fc;color:#111;cursor:pointer}#score{font-size:44px;margin:18px}</style>
<div class="card"><h1>Tap Challenge</h1><p>Tap the button as many times as you can!</p><div id="score">0</div><button id="tap">TAP</button><p id="time">Time: 15</p></div>
<script>let score=0,left=15,started=false;const s=document.querySelector('#score'),t=document.querySelector('#time');document.querySelector('#tap').onclick=()=>{if(left<=0)return;if(!started){started=true;const timer=setInterval(()=>{left--;t.textContent='Time: '+left;if(left<=0){clearInterval(timer);t.textContent='Finished! Final score: '+score}},1000)}score++;s.textContent=score};<\/script></html>`;
  }

  function respond(input, history = []) {
    const q = input.trim();
    const lower = ' ' + q.toLowerCase() + ' ';
    if (!q) return 'Send me a message and I’ll do my best to help.';
    if (patterns.greeting.test(q)) return 'Hey! I’m VeloBot. What would you like to work on?';
    if (patterns.identity.test(q)) return 'I’m VeloBot, a custom-built assistant. I use response rules, a small built-in knowledge base, and coding templates—not a downloaded AI model.';
    if (patterns.capability.test(q)) return 'I can answer selected general questions, explain concepts, do basic calculations, and generate starter website or mini-game code. I’m still a rule-based assistant, so I can misunderstand requests and I don’t have ChatGPT-level reasoning or live web access.';
    if (patterns.thanks.test(q)) return 'You’re welcome! What would you like to tackle next?';
    if (patterns.goodbye.test(q)) return 'See you later. Your VeloBot session will be here when you return.';
    if (patterns.time.test(q)) return 'Your device reports ' + new Date().toLocaleString() + '.';
    if (patterns.weather.test(q)) return 'I can’t check live weather yet because this version has no weather or web-search connection. Check your local weather service for current conditions.';
    if (patterns.website.test(q)) return makeWebsite(q);
    if (patterns.game.test(q)) return makeGame();
    const math = q.match(patterns.math);
    if (math) {
      const result = safeMath(math[1]);
      if (result !== null) return math[1].trim() + ' = ' + result;
    }
    for (const item of knowledge) if (item.keys.some(k => lower.includes(' ' + k + ' ') || lower.includes(k))) return item.answer;
    const def = q.match(patterns.definition);
    if (def) {
      const topic = def[2].replace(/[?!.]+$/, '').trim();
      return 'I don’t have a verified explanation for "' + topic + '" in my built-in knowledge yet. I can still help if you give me a little context or paste the material you want explained.';
    }
    if (patterns.feelings.test(q)) return 'That sounds like a lot to deal with. We can break it into smaller pieces. What’s the main thing you want help sorting out right now?';
    if (patterns.code.test(q)) return 'I can help with basic coding, but I need the exact goal or error. Paste the relevant code and the error message, and tell me what you expected to happen.';
    if (patterns.study.test(q)) return 'I can help explain a topic or work through a practice problem step by step. Send the exact question and tell me which part is confusing.';
    if (history.length) return 'I can use the recent messages in this chat, but I don’t have a general-purpose language model behind me. Could you rephrase that as a specific question or task?';
    return 'I’m still learning how to handle that kind of request. Try asking a specific question, requesting a basic calculation, or asking me to create a starter website or mini-game.';
  }

  window.VeloBrain = { respond };
})();