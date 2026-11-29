import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";

// Serves this folder over HTTP so index.html can fetch() data/*.json
// (browsers block fetch of local files under the file:// protocol).
const ROOT = process.cwd();
const PORT = Number(process.env.PORT ?? 4173);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

createServer((request, response) => {
  const pathname = decodeURIComponent(
    new URL(request.url ?? "/", "http://localhost").pathname,
  );
  const relative = normalize(pathname).replace(/^[/\\]+/, "");
  const target = relative ? join(ROOT, relative) : join(ROOT, "index.html");
  if (target !== ROOT && !target.startsWith(ROOT + sep)) {
    response.writeHead(403, { "content-type": "text/plain" }).end("Forbidden");
    return;
  }

  let file = target;
  try {
    if (statSync(file).isDirectory()) file = join(file, "index.html");
  } catch {
    response.writeHead(404, { "content-type": "text/plain" }).end("Not found");
    return;
  }

  response.writeHead(200, {
    "content-type": TYPES[extname(file).toLowerCase()] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
}).listen(PORT, () => {
  console.log(`Serving ${ROOT}`);
  console.log(`  http://localhost:${PORT}/`);
  console.log(`  http://localhost:${PORT}/data/civil.json`);
});
