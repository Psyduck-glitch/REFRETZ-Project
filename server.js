// Local server: serves index.html and the /api/ai endpoint.
//   ANTHROPIC_API_KEY=sk-ant-... node server.js
import http from "node:http";
import { readFile } from "node:fs/promises";
import handler from "./api/ai.js";

const PORT = process.env.PORT || 3000;

http.createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  if (path === "/api/ai") {
    let raw = "";
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 4_000_000) { res.statusCode = 413; return res.end("Too large"); }
    }
    try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = null; }
    return handler(req, res);
  }
  if (path === "/" || path === "/index.html") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.end(await readFile(new URL("./index.html", import.meta.url)));
  }
  res.statusCode = 404;
  res.end("Not found");
}).listen(PORT, () => console.log(`KrishiCycle running at http://localhost:${PORT}` + (process.env.ANTHROPIC_API_KEY ? "" : "  (ANTHROPIC_API_KEY is not set, AI calls will fall back)")));
