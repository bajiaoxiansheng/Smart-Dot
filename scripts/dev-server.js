// Smart Dot 本地预览服务器（零依赖，仅用 Node 内置模块）
// 用法：node scripts/dev-server.js [端口]
// 默认 http://127.0.0.1:8788 ，并把 /mobile 重写到 /mobile.html

const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "public");
const PORT = Number(process.argv[2] || process.env.PORT || 8788);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8"
};

function send(res, code, body, headers) {
  res.writeHead(code, Object.assign({ "Cache-Control": "no-store" }, headers || {}));
  res.end(body);
}

const server = http.createServer(function (req, res) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch (e) {
    return send(res, 400, "Bad Request", { "Content-Type": "text/plain; charset=utf-8" });
  }

  if (pathname === "/mobile") {
    res.statusCode = 302;
    res.setHeader("Location", "/mobile.html");
    return res.end();
  }
  if (pathname === "/about") {
    return send(res, 404, "Not Found", { "Content-Type": "text/plain; charset=utf-8" });
  }
  if (pathname.endsWith("/")) pathname += "index.html";

  const filePath = path.join(ROOT, pathname);
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) {
    return send(res, 403, "Forbidden", { "Content-Type": "text/plain; charset=utf-8" });
  }

  fs.readFile(filePath, function (err, buf) {
    if (err) {
      return send(res, 404, "Not Found: " + pathname, { "Content-Type": "text/plain; charset=utf-8" });
    }
    send(res, 200, buf, { "Content-Type": MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream" });
  });
});

server.listen(PORT, "127.0.0.1", function () {
  console.log("Smart Dot 预览已启动: http://127.0.0.1:" + PORT);
  console.log("移动端: http://127.0.0.1:" + PORT + "/mobile");
  console.log("静态根目录: " + ROOT);
});
