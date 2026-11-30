import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const frontendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = path.join(frontendRoot, "out");
const basePath = (process.env.BASE_PATH || "/web-ejemplo-1").replace(/\/$/, "");
const port = Number(process.env.PORT || 4173);
const contentTypes = {
  ".avif": "image/avif",
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

async function sendFile(response, file, status = 200, method = "GET") {
  const fileInfo = await stat(file);
  response.writeHead(status, {
    "content-length": fileInfo.size,
    "content-type": contentTypes[path.extname(file).toLowerCase()] ?? "application/octet-stream",
    "x-content-type-options": "nosniff",
  });
  if (method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(file).pipe(response);
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { allow: "GET, HEAD" }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url || "/", "http://localhost").pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  if (pathname === "/" && basePath) {
    response.writeHead(302, { location: `${basePath}/` }).end();
    return;
  }
  if (basePath && pathname === basePath) {
    response.writeHead(308, { location: `${basePath}/` }).end();
    return;
  }
  if (basePath && !pathname.startsWith(`${basePath}/`)) {
    response.writeHead(404).end();
    return;
  }

  const localPath = basePath ? pathname.slice(basePath.length) : pathname;
  let target = path.resolve(outputRoot, `.${localPath}`);
  if (target !== outputRoot && !target.startsWith(`${outputRoot}${path.sep}`)) {
    response.writeHead(400).end();
    return;
  }

  try {
    const targetInfo = await stat(target);
    if (targetInfo.isDirectory()) target = path.join(target, "index.html");
    await sendFile(response, target, 200, request.method);
  } catch {
    try {
      await sendFile(response, path.join(outputRoot, "404.html"), 404, request.method);
    } catch {
      response.writeHead(404).end("Not found");
    }
  }
});

server.listen(port, "127.0.0.1", () => {
  console.info(`Static export preview at http://localhost:${port}${basePath}/`);
});