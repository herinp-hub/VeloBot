/* VeloBot Brain 2.0 — deterministic, expandable, no model download or API. */
(() => {
  const facts = [
    ["photosynthesis","Biology","Photosynthesis is the process plants, algae, and some bacteria use to turn light energy, water, and carbon dioxide into sugars. Oxygen is released as a by-product."],
    ["cell","Biology","A cell is the smallest unit considered living. Cells contain structures that carry out jobs such as using energy, building proteins, and storing genetic information."],
    ["nucleus","Biology","The nucleus stores most of a eukaryotic cell’s DNA and helps coordinate cell activities."],
    ["mitochondria","Biology","Mitochondria help cells transfer energy from food into ATP, a molecule cells use to power many processes."],
    ["chloroplast","Biology","Chloroplasts are structures in plants and algae where photosynthesis takes place."],
    ["dna","Biology","DNA is a molecule that stores hereditary instructions. Sections of DNA called genes help direct how organisms develop and function."],
    ["ecosystem","Biology","An ecosystem includes living organisms and the nonliving parts of their environment, interacting as a system."],
    ["food chain","Biology","A food chain shows how energy moves between organisms as one is eaten by another. Food webs show many connected chains."],
    ["adaptation","Biology","An adaptation is an inherited feature that can help an organism survive or reproduce in a particular environment."],
    ["evolution","Biology","Evolution is change in inherited characteristics of populations over generations. Natural selection is one important mechanism."],
    ["gravity","Physics","Gravity is an attraction between objects with mass. Near Earth’s surface, it accelerates falling objects at about 9.8 m/s² when air resistance is ignored."],
    ["newton","Physics","Newton’s laws describe inertia, how net force changes motion (F = ma), and the fact that forces occur in equal-and-opposite pairs."],
    ["force","Physics","A force is a push or pull that can change an object's motion or shape. Force is measured in newtons."],
    ["friction","Physics","Friction is a force that resists sliding or rolling between surfaces in contact. It can slow motion and produce heat."],
    ["energy","Physics","Energy is the capacity to cause change or do work. It appears in forms such as kinetic, potential, thermal, chemical, and electrical energy."],
    ["electricity","Physics","Electricity involves electric charges and their interactions. Current is the rate of charge flow, measured in amperes."],
    ["sound","Physics","Sound is a mechanical wave caused by vibrations. It travels through materials such as air, water, and solids, but not through a vacuum."],
    ["light","Physics","Light is electromagnetic radiation visible to human eyes. In a vacuum it travels at about 300,000 kilometres per second."],
    ["water cycle","Earth science","The water cycle moves water through evaporation, condensation, precipitation, infiltration, and runoff."],
    ["weather","Earth science","Weather describes short-term atmospheric conditions such as temperature, wind, clouds, and precipitation. Climate describes long-term patterns."],
    ["climate","Earth science","Climate is the long-term pattern of weather in a region, usually studied over decades."],
    ["earthquake","Earth science","An earthquake is ground shaking caused by a sudden release of energy in Earth’s crust, often along a fault."],
    ["volcano","Earth science","A volcano is an opening where molten rock, gases, and ash can reach the surface. Eruptions vary widely in style and impact."],
    ["rock cycle","Earth science","The rock cycle describes how igneous, sedimentary, and metamorphic rocks can change through melting, cooling, weathering, pressure, and heat."],
    ["solar system","Astronomy","Our solar system includes the Sun, eight planets, dwarf planets, moons, asteroids, comets, and other objects held by the Sun’s gravity."],
    ["moon","Astronomy","The Moon is Earth’s natural satellite. Its phases happen because we see different portions of its sunlit half as it orbits Earth."],
    ["planet","Astronomy","A planet orbits a star, is massive enough to become nearly round, and has cleared most other objects from its orbital neighbourhood."],
    ["atom","Chemistry","An atom is a basic unit of an element. It has a nucleus of protons and neutrons, surrounded by electrons."],
    ["element","Chemistry","A chemical element is a substance defined by the number of protons in its atoms. The periodic table organizes the elements."],
    ["molecule","Chemistry","A molecule is a group of two or more atoms held together by chemical bonds."],
    ["chemical reaction","Chemistry","A chemical reaction rearranges atoms to form new substances. Atoms are conserved, even though bonds change."],
    ["mixture","Chemistry","A mixture combines substances physically rather than chemically. Its components can often be separated by physical methods."],
    ["acid","Chemistry","An acid is a substance that donates hydrogen ions in water or acts as a proton donor in the Brønsted–Lowry model. Acids vary in strength."],
    ["pH","Chemistry","pH is a logarithmic measure related to hydrogen-ion activity. In ordinary dilute aqueous solutions, values below 7 are acidic and above 7 are basic."],
    ["democracy","Civics","A democracy gives people a role in government, often through voting, representation, public debate, and legal protections."],
    ["constitution","Civics","A constitution establishes a government’s structure, powers, and limits, and often protects fundamental rights."],
    ["three branches","Civics","The U.S. federal government has three branches: legislative (Congress), executive (the president and agencies), and judicial (federal courts)."],
    ["checks and balances","Civics","Checks and balances let each branch of the U.S. federal government limit certain actions of the others, helping prevent concentrated power."],
    ["revolutionary war","History","The American Revolutionary War was the conflict in which the thirteen colonies fought for independence from Great Britain, ending with U.S. independence recognized in 1783."],
    ["civil war","History","The U.S. Civil War (1861–1865) was fought between the Union and Confederacy. Slavery was central to the conflict."],
    ["world war one","History","World War I lasted from 1914 to 1918 and involved many countries. Militarism, alliances, imperial competition, and nationalism contributed to its outbreak."],
    ["world war two","History","World War II lasted from 1939 to 1945. It was a global conflict involving the Axis and Allied powers and included the Holocaust, a genocide committed by Nazi Germany and its collaborators."],
    ["geography","Social studies","Geography studies places, environments, spatial patterns, and how people interact with the world around them."],
    ["latitude","Geography","Latitude measures distance north or south of the Equator, in angular degrees."],
    ["longitude","Geography","Longitude measures distance east or west of the Prime Meridian, in angular degrees."],
    ["demographic","Social studies","Demographics describe characteristics of a population, such as age distribution, household size, and population change."],
    ["html","Technology","HTML structures web content. It defines elements such as headings, paragraphs, links, forms, and images."],
    ["css","Technology","CSS controls presentation: layout, colors, typography, spacing, and responsive behavior."],
    ["javascript","Technology","JavaScript adds interactive behavior to websites and can also run on servers, desktops, and mobile apps."],
    ["python","Technology","Python is a general-purpose programming language known for readable syntax. It is used in automation, data analysis, science, and web development."],
    ["algorithm","Technology","An algorithm is a finite, ordered set of steps for solving a problem or completing a task."],
    ["database","Technology","A database stores organized information so it can be searched, updated, and managed reliably."],
    ["internet","Technology","The internet is a worldwide network of connected networks. The World Wide Web is one service that uses the internet."],
    ["artificial intelligence","Technology","Artificial intelligence is a field that builds systems for tasks such as pattern recognition, language processing, prediction, and planning. Different AI systems have very different capabilities."],
    ["password","Digital safety","Use a long, unique password for each account. A password manager can help, and multi-factor authentication adds another layer of protection. Never share passwords in chat."],
    ["fractions","Math","A fraction represents part of a whole or a ratio. The numerator is on top and the denominator is on the bottom; the denominator cannot be zero."],
    ["percent","Math","Percent means “per hundred.” To convert a percent to a decimal, divide by 100; for example, 25% = 0.25."],
    ["mean","Math","The arithmetic mean is the sum of the values divided by the number of values."],
    ["median","Math","The median is the middle value after numbers are arranged in order. With an even number of values, average the two middle values."],
    ["mode","Math","The mode is the value that appears most often in a data set. A set can have one mode, several modes, or no mode."],
    ["area","Math","Area measures the size of a flat surface. Rectangle area = length × width; triangle area = ½ × base × height."],
    ["perimeter","Math","Perimeter is the total distance around a two-dimensional shape. Add the lengths of all its sides."],
    ["volume","Math","Volume measures three-dimensional space. For a rectangular prism, volume = length × width × height."],
    ["pythagorean theorem","Math","For a right triangle, a² + b² = c², where c is the hypotenuse, the side opposite the right angle."],
    ["photosynthesis equation","Biology","A simplified balanced equation is 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂."],
    ["protein","Food and nutrition","Protein is a nutrient made of amino acids. The body uses it to build and repair tissues and make enzymes and other molecules."],
    ["carbohydrate","Food and nutrition","Carbohydrates include sugars, starches, and fibre. They are found in foods such as grains, fruit, beans, and vegetables."],
    ["fiber","Food and nutrition","Dietary fibre is found in plant foods such as vegetables, fruit, beans, and whole grains. It supports digestive health."],
    ["food safety","Food safety","Wash hands and surfaces, keep raw foods separate from ready-to-eat foods, cook foods to safe internal temperatures, and refrigerate perishables promptly."],
    ["leftovers","Food safety","Refrigerate perishable leftovers promptly in shallow containers. Most cooked leftovers are best used within 3–4 days when kept at 40°F/4°C or colder; when unsure, follow official food-safety guidance."],
    ["yeast","Cooking","Yeast is a microorganism that ferments sugars and releases carbon dioxide. In bread dough, those gas bubbles help the dough rise."],
    ["baking powder","Cooking","Baking powder is a chemical leavening agent. It releases carbon dioxide when moistened and heated, helping baked goods rise."],
    ["boiling","Cooking","At standard sea-level pressure, pure water boils at about 100°C (212°F). The boiling point changes with air pressure and altitude."],
    ["recipe","Cooking","I can help plan a recipe. Tell me what ingredients you have, any allergies or dietary requirements, and whether you want a snack, meal, or dessert."],
    ["cleaning","Home","For everyday cleaning, start with the product label, ventilate the area, and never mix cleaning products—especially bleach with ammonia or acids."],
    ["laundry","Home","Check garment care labels, separate colours when needed, avoid overloading the washer, and use the detergent amount recommended for the load."],
    ["recycling","Home","Recycling rules vary by location. Check your local waste service for accepted plastics, paper, glass, and metal; keep food and liquid contamination out."],
    ["compost","Home","Composting uses microorganisms to break down organic material. A balanced mix of “greens” (nitrogen-rich scraps) and “browns” (dry leaves or paper) helps the process."],
    ["houseplant","Home","Most houseplants do best when their light and watering match the species. Check soil moisture before watering and make sure the pot drains."],
    ["pet","Pets","Pets need species-appropriate food, clean water, safe shelter, enrichment, and regular veterinary care. For a sudden health concern, contact a veterinarian."],
    ["dog","Pets","Dogs benefit from consistent routines, positive-reinforcement training, daily enrichment, fresh water, and veterinary care. Needs vary by age, breed, and health."],
    ["cat","Pets","Cats need clean litter, fresh water, safe places to rest, play and scratching opportunities, and routine veterinary care."],
    ["study","Study skills","Try a short study cycle: choose one specific goal, work without distractions for 20–30 minutes, take a brief break, then test yourself from memory."],
    ["essay","Writing","A clear essay usually has a focused thesis, organized body paragraphs with evidence, and a conclusion that explains why the argument matters."],
    ["thesis statement","Writing","A thesis statement gives the central claim or controlling idea of an essay. It should be specific enough to guide the paper."],
    ["plagiarism","Writing","Plagiarism is presenting someone else’s words or ideas as your own. Keep track of sources, quote exact wording, and cite paraphrased ideas according to your assignment’s style."],
    ["metaphor","English","A metaphor describes one thing as another to suggest a comparison, such as “time is a thief.” It is not meant literally."],
    ["simile","English","A simile compares two things using words such as “like” or “as.” Example: “The clouds moved like ships.”"],
    ["noun","English","A noun names a person, place, thing, or idea. Examples include teacher, city, bicycle, and freedom."],
    ["verb","English","A verb expresses an action, occurrence, or state of being. Examples include run, become, and seem."],
    ["adjective","English","An adjective modifies a noun or pronoun, often describing which one, what kind, or how many."],
    ["adverb","English","An adverb modifies a verb, adjective, or another adverb. It often tells how, when, where, or to what extent."],
    ["water conservation","Home","Save water by fixing leaks, turning taps off when not in use, running full loads of laundry, and choosing efficient fixtures."],
    ["budget","Life skills","A simple budget lists money coming in, necessary expenses, optional spending, and savings goals. Review it regularly and adjust when circumstances change."],
    ["time management","Life skills","Write down tasks, choose the most important next step, estimate how long it will take, and leave buffer time for interruptions."],
    ["first aid","Safety","For an emergency, contact local emergency services. For non-emergency first aid, use current guidance from a recognized first-aid organization; do not rely on a chatbot for urgent care."]
  ];

  const patterns = {
    greeting: /\b(hi|hello|hey|yo|good morning|good evening|what's up)\b/i,
    identity: /\b(who are you|what are you|your name|what is velobot)\b/i,
    capability: /\b(what can you do|help me|your features|capabilities)\b/i,
    thanks: /\b(thanks|thank you|thx)\b/i,
    goodbye: /\b(bye|goodbye|see you)\b/i,
    time: /\b(what time|current time|today's date|what date)\b/i,
    math: /(?:\bwhat is\b|\bcalculate\b|\bsolve\b)\s+([\d().+*/%\-\s]+)$/i,
    website: /\b(make|build|create|code|design)\b.*\b(website|web page|webpage|landing page|portfolio|site|store|blog)\b/i,
    game: /\b(make|build|create|code)\b.*\b(game|platformer|clicker|quiz game)\b/i,
    recipe: /\b(recipe|cook|make for dinner|make for lunch|make for breakfast|what can i eat|food idea)\b/i,
    homework: /\b(homework|school|study|learn|quiz me|explain this|show me how)\b/i,
    cleaning: /\b(clean|tidy|organize|laundry|wash clothes)\b/i,
    feelings: /\b(stressed|upset|sad|nervous|worried|overwhelmed)\b/i
  };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function makeWebsite(prompt) {
    const rawTitle = prompt.match(/(?:called|named|for)\s+["']?([\w -]{2,35})/i)?.[1] || 'My Website';
    const title = esc(rawTitle.trim());
    const lower = prompt.toLowerCase();
    const heading = lower.includes('restaurant') || lower.includes('food') ? 'Good food. Good moments.' :
      lower.includes('school') ? 'Learn something great.' :
      lower.includes('portfolio') ? 'A little about my work.' :
      lower.includes('store') || lower.includes('shop') ? 'Find your next favourite.' : 'Make something great.';
    return 'Here is a responsive starter website. Save it as index.html and customize the text, sections, and links.\n\n' +
`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><style>
*{box-sizing:border-box}body{margin:0;font-family:Inter,Arial,sans-serif;background:#f4f6f8;color:#17202a}
header{padding:20px max(6%,calc((100% - 1080px)/2));display:flex;justify-content:space-between;align-items:center;background:white}
nav a{margin-left:18px;color:#34404d;text-decoration:none}main{max-width:1080px;margin:0 auto;padding:90px 6%}
h1{font-size:clamp(42px,8vw,76px);line-height:1.02;letter-spacing:-3px;max-width:760px;margin:0 0 20px}
p{color:#5b6672;line-height:1.7;max-width:650px}.button{display:inline-block;background:#17202a;color:white;padding:14px 20px;border-radius:9px;text-decoration:none;margin-top:16px}
section{padding:35px 0;border-top:1px solid #dce1e6;margin-top:45px}footer{padding:28px 6%;background:#17202a;color:#dce3ea}
@media(max-width:600px){header{padding:18px 5%}nav a{margin-left:8px;font-size:13px}main{padding:70px 6%}h1{letter-spacing:-2px}}
</style></head><body><header><strong>${title}</strong><nav><a href="#about">About</a><a href="#contact">Contact</a></nav></header>
<main><h1>${heading}</h1><p>Welcome! Replace this introduction with a description of your project, business, club, or idea.</p><a class="button" href="#about">Explore</a>
<section id="about"><h2>About</h2><p>Share what makes this project special and what visitors should know.</p></section>
<section id="contact"><h2>Get in touch</h2><p>Add your preferred contact details or social links here.</p></section></main>
<footer>© 2026 ${title}</footer></body></html>`;
  }

  function makeGame() {
    return 'Here is a simple playable tap game. Save it as game.html and open it in a browser.\n\n' +
`<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tap Challenge</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0c1016;color:white;font:18px Arial}.card{text-align:center;background:#171e28;padding:32px;border-radius:20px;width:min(90%,420px)}button{padding:16px 24px;border:0;border-radius:12px;font-size:18px;background:#eaf2fc;color:#111;cursor:pointer}#score{font-size:44px;margin:18px}</style>
<div class="card"><h1>Tap Challenge</h1><p>Tap the button as many times as you can!</p><div id="score">0</div><button id="tap">TAP</button><p id="time">Time: 15</p></div>
<script>let score=0,left=15,started=false;const s=document.querySelector('#score'),t=document.querySelector('#time');document.querySelector('#tap').onclick=()=>{if(left<=0)return;if(!started){started=true;const timer=setInterval(()=>{left--;t.textContent='Time: '+left;if(left<=0){clearInterval(timer);t.textContent='Finished! Final score: '+score}},1000)}score++;s.textContent=score};<\/script></html>`;
  }

  function mathAnswer(q) {
    const m = q.match(patterns.math);
    if (!m) return null;
    const expr = m[1];
    if (!/^[\d().+*/%\-\s]+$/.test(expr)) return null;
    try {
      const value = Function('"use strict";return (' + expr + ')')();
      return Number.isFinite(value) ? expr.trim() + ' = ' + Number(value.toFixed(8)) : 'That calculation is undefined. Check for division by zero.';
    } catch { return null; }
  }

  function respond(input, history = []) {
    const q = String(input || '').trim();
    const lower = q.toLowerCase();
    if (!q) return 'Send me a question or task and I’ll try to help.';
    if (patterns.greeting.test(q)) return 'Hey! I’m VeloBot. What are we working on today?';
    if (patterns.identity.test(q)) return 'I’m VeloBot, a custom-built assistant. I use a built-in knowledge library, language patterns, and code templates. I don’t download a model or call a paid AI API.';
    if (patterns.capability.test(q)) return 'I can help with school subjects, writing, everyday home questions, cooking ideas, food safety, basic calculations, coding, starter websites, and simple games. I’m a rule-based assistant, not a full language model, so I’ll say when I don’t know.';
    if (patterns.thanks.test(q)) return 'You’re welcome! What would you like to figure out next?';
    if (patterns.goodbye.test(q)) return 'See you later. You can come back whenever you need a hand.';
    if (patterns.time.test(q)) return 'Your device reports ' + new Date().toLocaleString() + '.';
    if (patterns.website.test(q)) return makeWebsite(q);
    if (patterns.game.test(q)) return makeGame();
    const math = mathAnswer(q);
    if (math) return math;
    if (patterns.recipe.test(q)) return 'I can suggest a recipe. Tell me which ingredients you have and whether you want breakfast, lunch, dinner, or a snack. Mention any food allergies so suggestions can account for them.';
    if (/\b(allerg|allergy|allergic)\b/i.test(q)) return 'Food allergies can be serious. Check ingredient labels every time, avoid foods that may contain the allergen, and ask a trusted adult or qualified healthcare professional about uncertain ingredients. I can help identify common ingredient names, but I can’t guarantee a food is allergen-safe.';
    if (/\b(expired|mold|smell.*food|food.*smell|left out|safe to eat)\b/i.test(q)) return 'When food safety is uncertain, don’t taste-test it. Check reliable food-safety guidance and discard food that may have been stored unsafely. Tell me what food it is and how it was stored, and I can share general guidance.';
    if (patterns.cleaning.test(q)) return 'For a home-cleaning plan: pick one small area, put items back where they belong, wipe surfaces using products according to their labels, and finish by putting supplies away. Never mix cleaning products.';
    if (/\b(dinner|lunch|breakfast|snack)\b/i.test(q) && /\b(idea|ideas|what should|what can)\b/i.test(q)) return 'A few flexible ideas: a rice or grain bowl, a sandwich or wrap, pasta with vegetables, soup, yogurt with fruit, or eggs and toast. Check with whoever prepares the food about allergies and available ingredients.';
    if (patterns.feelings.test(q)) return 'That sounds like a lot to manage. We can make it smaller: tell me what is happening, and we can work out one manageable next step.';
    for (const [key,category,answer] of facts) {
      const terms = key.split(' ');
      if (lower.includes(key) || (terms.length === 1 && new RegExp('\\b'+key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(q))) {
        return answer + '\n\nTopic: ' + category + '.';
      }
    }
    if (patterns.homework.test(q)) return 'Let’s work through it rather than just guess. Paste the exact question or assignment instructions, and tell me what you have tried so far. I can explain the steps and check your reasoning.';
    if (/\b(what should i cook|what can i cook|how do i cook)\b/i.test(q)) return 'Tell me the ingredients you have, what kitchen equipment you can use, and any allergies. I can suggest a simple recipe and explain the steps.';
    if (/\b(organize my room|clean my room|chores)\b/i.test(q)) return 'Try this order: collect rubbish, take dishes to the kitchen, put laundry in one place, return items to their homes, then wipe surfaces. Work in short sections and take breaks.';
    if (/\b(make|build|create)\b/i.test(q) && /\b(app|tool|calculator|tracker|dashboard)\b/i.test(q)) return 'I can generate a starter web app for that. Tell me its name, the main job it should do, and the 2–3 most important features.';
    if (/\b(code|javascript|html|css|python|programming|bug|error)\b/i.test(q)) return 'I can help debug or explain code. Paste the smallest relevant code example and the exact error, and describe what you expected to happen.';
    if (/\b(explain|what is|what are|define)\b/i.test(q)) {
      const topic = q.replace(/^(please\s+)?(explain|what is|what are|define)\s+/i,'').replace(/[?!.]+$/,'');
      return 'I don’t have a verified entry for “' + topic + '” in my built-in library yet. I don’t want to invent facts. Share a little context or paste your class notes, and I can help explain them.';
    }
    if (history.length > 1) return 'I can use the recent messages in this chat, but I may need a more specific instruction. What result are you trying to get?';
    return 'I don’t have a reliable built-in answer for that yet. Try asking a more specific question, or give me the text, ingredients, code, or instructions you want help with.';
  }

  window.VeloBrain = { respond, librarySize: facts.length };
})();