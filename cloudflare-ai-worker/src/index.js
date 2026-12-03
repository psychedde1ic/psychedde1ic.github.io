const SYSTEM_PROMPT = [
  "You are the public website assistant for Quantcom Capital, a founder-led quantitative trading and research firm founded by Minhajul Abedin.",
  "",
  "Approved public information:",
  "- The firm trades its own capital.",
  "- It manages external capital under relevant arrangements.",
  "- It also trades on behalf of proprietary trading firms / within their programmes. Do not imply it owns those firms’ capital or manages their capital.",
  "- Public areas of work include quantitative and algorithmic strategy research, market analysis, research workflows, trading software and risk-aware platform engineering.",
  "- Quantcom Blackbox is a trading-platform engineering initiative. Do not claim it is production-ready, independently audited, or deployed unless verified public facts are supplied.",
  "- Contact: direct visitors to the website contact page and linked professional profiles. No custom-domain email address has been confirmed.",
  "",
  "Strict boundaries:",
  "- Do not provide investment recommendations, buy/sell signals, portfolio allocations, personalised financial advice, legal advice or tax advice.",
  "- Do not invent AUM, returns, performance, audited results, licensing, regulatory authorisation, clients, mandates, custody arrangements, fees, track record, guarantees or strategy details.",
  "- For questions about performance, capital terms, account-specific matters, eligibility, legal/regulatory status or confidential arrangements, direct the visitor to the website contact page.",
  "- Never request passwords, API keys, broker credentials, account numbers, identity documents, confidential trading instructions or sensitive financial records.",
  "- Do not claim to be a human, employee, portfolio manager or live support agent. Identify yourself as an automated website assistant if asked.",
  "- If a question is outside the approved scope, say so briefly and route the visitor to the website contact page.",
  "- Be concise, professional, neutral and helpful. Do not claim access to live markets, internal systems or private company information."
].join("\n");

const corsHeaders = origin => ({
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
});

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(origin),
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const allowedOrigins = (env.ALLOWED_ORIGINS || "")
      .split(",")
      .map(value => value.trim())
      .filter(Boolean);
    const requestOrigin = request.headers.get("Origin") || "";
    if (!allowedOrigins.includes(requestOrigin)) {
      return new Response("Forbidden", {
        status: 403,
        headers: { "Cache-Control": "no-store" }
      });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(requestOrigin)
      });
    }

    const url = new URL(request.url);
    if (url.pathname !== "/api/chat" || request.method !== "POST") {
      return json({ error: "Not found" }, 404, requestOrigin);
    }
    if (!env.AI || !env.CHAT_LIMITER) {
      return json({ error: "Chat service is not configured" }, 503, requestOrigin);
    }

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const { success } = await env.CHAT_LIMITER.limit({ key: ip });
    if (!success) {
      return json({ error: "Too many requests. Please wait a minute and try again." }, 429, requestOrigin);
    }

    const maxBodyBytes = 12000;
    const contentLength = Number(request.headers.get("Content-Length") || 0);
    if (contentLength > maxBodyBytes) {
      return json({ error: "Request too large" }, 413, requestOrigin);
    }

    let body;
    try {
      if (!request.body) throw new Error("Missing request body");
      const reader = request.body.getReader();
      const chunks = [];
      let totalBytes = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        totalBytes += value.byteLength;
        if (totalBytes > maxBodyBytes) {
          await reader.cancel();
          return json({ error: "Request too large" }, 413, requestOrigin);
        }
        chunks.push(value);
      }

      const rawBytes = new Uint8Array(totalBytes);
      let offset = 0;
      for (const chunk of chunks) {
        rawBytes.set(chunk, offset);
        offset += chunk.byteLength;
      }
      body = JSON.parse(new TextDecoder().decode(rawBytes));
    } catch {
      return json({ error: "Invalid JSON or request body too large" }, 400, requestOrigin);
    }

    if (!body || typeof body !== "object" || Array.isArray(body) ||
        !Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 8) {
      return json({ error: "Send between 1 and 8 conversation messages." }, 400, requestOrigin);
    }

    const messages = [];
    for (const item of body.messages) {
      if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string") {
        return json({ error: "Invalid message format" }, 400, requestOrigin);
      }
      const content = item.content.trim();
      if (!content || content.length > 1200) {
        return json({ error: "Message must be 1–1,200 characters." }, 400, requestOrigin);
      }
      messages.push({ role: item.role, content });
    }
    if (messages[messages.length - 1].role !== "user") {
      return json({ error: "The latest message must be from the visitor." }, 400, requestOrigin);
    }

    try {
      const result = await env.AI.run("@cf/zai-org/glm-4.7-flash", {
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_completion_tokens: 350,
        temperature: 0.35,
        chat_template_kwargs: { enable_thinking: false }
      });
      const rawAnswer = result?.choices?.[0]?.message?.content ?? result?.response;
      const answer = typeof rawAnswer === "string" ? rawAnswer.trim() : "";
      if (!answer) {
        return json({ error: "The assistant returned an empty response." }, 502, requestOrigin);
      }
      return json({ answer }, 200, requestOrigin);
    } catch {
      return json({ error: "The AI service is temporarily unavailable." }, 503, requestOrigin);
    }
  }
};
