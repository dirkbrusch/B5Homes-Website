// Serves the static export (out/) like GitHub Pages does: /page -> /page.html
// Usage: node scripts/serve-out.mjs [port]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const port = Number(process.argv[2] || 3100);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".ico": "image/x-icon", ".woff2": "font/woff2", ".txt": "text/plain" };
http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let f = path.join(root, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = fs.existsSync(f + ".html") ? f + ".html" : path.join(f, "index.html");
  else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f = f + ".html";
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404, { "Content-Type": "text/html" }); return fs.createReadStream(path.join(root, "404.html")).pipe(res); }
  const stat = fs.statSync(f); const type = types[path.extname(f)] || "application/octet-stream";
  const range = req.headers.range;
  if (range && type === "video/mp4") {
    const [s, e] = range.replace("bytes=", "").split("-"); const start = +s; const end = e ? +e : stat.size - 1;
    res.writeHead(206, { "Content-Range": `bytes ${start}-${end}/${stat.size}`, "Accept-Ranges": "bytes", "Content-Length": end - start + 1, "Content-Type": type });
    return fs.createReadStream(f, { start, end }).pipe(res);
  }
  res.writeHead(200, { "Content-Type": type, "Content-Length": stat.size }); fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log(`Serving out/ on http://localhost:${port}`));
