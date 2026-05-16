const fs = require("fs");
const http = require("http");
const path = require("path");

const root = path.resolve(__dirname, "..", "out");
const port = Number(process.env.PORT || 3000);

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2"
};

function resolveFile(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0]);
  const candidates =
    cleanPath === "/"
      ? ["index.html"]
      : [
          cleanPath.slice(1),
          `${cleanPath.slice(1)}.html`,
          path.join(cleanPath.slice(1), "index.html")
        ];

  for (const candidate of candidates) {
    const filePath = path.normalize(path.join(root, candidate));
    if (filePath.startsWith(root) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      return filePath;
    }
  }

  return path.join(root, "404.html");
}

const server = http.createServer((request, response) => {
  const filePath = resolveFile(request.url || "/");
  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    response.writeHead(filePath.endsWith("404.html") ? 404 : 200, {
      "Content-Type": types[path.extname(filePath).toLowerCase()] || "application/octet-stream"
    });
    response.end(data);
  });
});

server.listen(port, () => {
  console.log(`Ice Interior static preview running at http://localhost:${port}`);
});
