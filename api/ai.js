// Beyond the Brush: AI endpoint for the free AI tools on the site.
// Runs on Vercel as a serverless function at /api/ai.
// The key lives ONLY in Vercel → Settings → Environment Variables → ANTHROPIC_API_KEY.
// Never put the key in this file or anywhere in the repo.

const MODEL = process.env.AI_MODEL || "claude-sonnet-5-5";
const MAX_PROMPT = 6000;          // characters
const MAX_IMAGES = 1;
const MAX_IMAGE_BYTES = 3_000_000;
const PER_MINUTE = 8;             // requests per visitor per minute (best effort)
const ALLOWED = [/^https:\/\/(www\.)?arafinartistry\.com$/, /^https:\/\/beyond-the-brush[\w-]*\.vercel\.app$/, /^http:\/\/localhost(:\d+)?$/];

const hits = new Map();
function limited(ip) {
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 60_000);
  list.push(now); hits.set(ip, list);
  return list.length > PER_MINUTE;
}

function parseJson(text) {
  const t = String(text || "").replace(/```json|```/g, "").trim();
  try { return JSON.parse(t); } catch (e) {}
  const a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch (e) {} }
  return null;
}

module.exports = async function handler(req, res) {
  const origin = req.headers.origin || "";
  if (origin && ALLOWED.some(r => r.test(origin))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  if (req.method === "OPTIONS") { res.setHeader("Access-Control-Allow-Methods", "POST"); res.setHeader("Access-Control-Allow-Headers", "Content-Type"); return res.status(204).end(); }
  // GET tells the site whether live AI is switched on (key added in Vercel).
  if (req.method === "GET") { res.setHeader("Cache-Control", "no-store"); return res.status(200).json({ ready: !!process.env.ANTHROPIC_API_KEY }); }
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (origin && !ALLOWED.some(r => r.test(origin))) return res.status(403).json({ error: "origin" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: "not_configured" });

  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ code: "rate_limited" });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const prompt = String(body.prompt || "").slice(0, MAX_PROMPT);
  if (!prompt) return res.status(400).json({ error: "prompt" });

  const content = [];
  for (const url of (body.images || []).slice(0, MAX_IMAGES)) {
    const m = /^data:(image\/(?:jpeg|png|webp|gif));base64,(.+)$/.exec(String(url));
    if (!m || m[2].length * 0.75 > MAX_IMAGE_BYTES) return res.status(400).json({ error: "image" });
    content.push({ type: "image", source: { type: "base64", media_type: m[1], data: m[2] } });
  }
  content.push({ type: "text", text: prompt + "\n\nReply with JSON only, no other text." });

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: MODEL, max_tokens: 1200, messages: [{ role: "user", content }] })
    });
    if (r.status === 429) return res.status(429).json({ code: "rate_limited" });
    if (!r.ok) { console.error("anthropic", r.status, await r.text()); return res.status(502).json({ error: "upstream" }); }
    const data = await r.json();
    const text = (data.content || []).filter(c => c.type === "text").map(c => c.text).join("");
    const json = parseJson(text);
    if (!json) return res.status(502).json({ error: "bad_json" });
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json(json);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "server" });
  }
};
