export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "WEB_SEARCH_NOT_CONFIGURED" });
  }

  try {
    const body = req.body || {};
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    if (!message) return res.status(400).json({ error: "Message is required" });
    if (message.length > 6000) return res.status(413).json({ error: "Message is too long" });

    const transcript = history
      .filter(item => item && (item.role === "user" || item.role === "assistant") && typeof item.content === "string")
      .map(item => (item.role === "user" ? "User: " : "VeloBot: ") + item.content.slice(0, 3000))
      .join("\n");

    const prompt = [
      "You are VeloBot, a helpful assistant for school, home, food, learning, and creative coding.",
      "Answer the user's actual question clearly and accurately. Use Google Search for current facts or when useful.",
      "Prefer trustworthy, relevant sources. Explain uncertainty and never invent facts, quotations, or sources.",
      "Keep answers age-appropriate. For schoolwork, explain the reasoning instead of only giving an answer.",
      "For health, food safety, and other safety-sensitive topics, give cautious general information and recommend a trusted adult or qualified professional when appropriate.",
      transcript ? "Recent conversation:\n" + transcript : "",
      "Current user message:\n" + message
    ].filter(Boolean).join("\n\n");

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        model: "gemini-3.8-flash",
        input: prompt,
        tools: [{ type: "google_search" }]
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = data.error?.message || "Google's AI service could not complete the request.";
      return res.status(response.status >= 400 && response.status < 500 ? response.status : 502)
        .json({ error: message });
    }

    let reply = typeof data.output_text === "string" ? data.output_text : "";
    const sources = [];
    let suggestions = "";

    for (const step of (Array.isArray(data.steps) ? data.steps : [])) {
      if (step.type === "model_output" && Array.isArray(step.content)) {
        const textBlocks = step.content.filter(block => block && block.type === "text");
        if (!reply) reply = textBlocks.map(block => block.text || "").join("\n").trim();
        for (const block of textBlocks) {
          for (const annotation of (Array.isArray(block.annotations) ? block.annotations : [])) {
            if (annotation && annotation.type === "url_citation" && typeof annotation.url === "string") {
              sources.push({
                title: typeof annotation.title === "string" && annotation.title ? annotation.title : annotation.url,
                url: annotation.url
              });
            }
          }
        }
      }
      if (step.type === "google_search_result" && Array.isArray(step.result)) {
        for (const item of step.result) {
          const html = item?.search_suggestions || item?.searchSuggestions;
          if (typeof html === "string" && html) suggestions = html;
        }
      }
    }

    const uniqueSources = [];
    const seen = new Set();
    for (const source of sources) {
      if (!seen.has(source.url)) {
        seen.add(source.url);
        uniqueSources.push(source);
      }
    }

    return res.status(200).json({
      reply: reply || "Google Search returned no answer. Try rephrasing your question.",
      sources: uniqueSources.slice(0, 8),
      suggestions,
      searchUsed: true
    });
  } catch (error) {
    return res.status(500).json({ error: "VeloBot could not reach Google Search right now." });
  }
}