import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".wav": "audio/wav",
  ".txt": "text/plain",
};
for (const [folder, port, spa] of [
  ["apps/marketing/out", 3000, false],
  ["apps/dashboard/dist", 5173, true],
]) {
  const root = resolve(folder);
  createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(
        new URL(req.url, "http://localhost").pathname,
      );
      let file = resolve(root, "." + pathname);
      if (file !== root && !file.startsWith(root + sep)) {
        res.writeHead(403).end();
        return;
      }
      try {
        if ((await stat(file)).isDirectory())
          file = resolve(file, "index.html");
        await stat(file);
      } catch {
        if (spa && !extname(pathname)) file = resolve(root, "index.html");
        else {
          file = resolve(root, "404.html");
          res.statusCode = 404;
        }
      }
      const body = await readFile(file);
      res.setHeader(
        "Content-Type",
        types[extname(file)] ?? "application/octet-stream",
      );
      res.end(body);
    } catch {
      res.writeHead(404).end("Static file not found. Run npm run build first.");
    }
  }).listen(port, "127.0.0.1", () =>
    process.stdout.write(
      `Static ${spa ? "dashboard" : "marketing"} preview: http://localhost:${port}\n`,
    ),
  );
}
