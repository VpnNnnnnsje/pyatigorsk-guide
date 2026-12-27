const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = Number(process.env.PORT) || 3000;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname); }
  catch { res.writeHead(400); return res.end("Bad request"); }

  let file = path.resolve(root, "." + pathname);
  if (!file.startsWith(root + path.sep) && file !== path.join(root, "index.html")) {
    res.writeHead(403); return res.end("Forbidden");
  }
  if (pathname.endsWith("/")) file = path.join(file, "index.html");

  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) file = path.join(root, "index.html");
    fs.readFile(file, (readErr, data) => {
      if (readErr) { res.writeHead(404); return res.end("Not found"); }
      res.writeHead(200, {
        "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream",
        "Cache-Control": path.extname(file) === ".html" ? "no-cache" : "public, max-age=3600"
      });
      res.end(data);
    });
  });
}).listen(port, "0.0.0.0", () => console.log("ГОРЫ РЯДОМ listening on " + port));
