#!/usr/bin/env node
// Renders the project artwork in assets/art/ from tools/art.html (three.js + canvas).
//
//   node tools/render-art.mjs      then open http://localhost:5199

import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";

const root = new URL("..", import.meta.url);
createServer(async (req, res) => {
  const path = req.url.slice(1);
  if (req.method === "POST") {
    if (!/^[a-z0-9_]+\.(webp|png)$/.test(path)) return res.writeHead(400).end();
    const parts = [];
    for await (const c of req) parts.push(c);
    await writeFile(new URL(`assets/art/${path}`, root), Buffer.concat(parts));
    return res.end("ok");
  }
  if (/^(assets\/shots|tools\/icons)\/[a-z_]+\.webp$/.test(path)) {
    try { res.setHeader("content-type", "image/webp"); return res.end(await readFile(new URL(path, root))); }
    catch { return res.writeHead(404).end(); }
  }
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.end(await readFile(new URL("tools/art.html", root)));
}).listen(5199, "127.0.0.1", () => console.log("open http://localhost:5199"));
