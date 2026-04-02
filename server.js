// server.js
require("dotenv").config();
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const next = require("next");

const dev = process.env.NODE_ENV !== "production";
const hostname = !dev ? "247torax.com" : process.env.HOSTNAME;
const port = process.env.PORT || 3002;
// when using middleware `hostname` and `port` must be provided below
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();
const path = require("path");

app.prepare().then(() => {
  const server = express();

  server.use(
    "/v1/admin/api",
    createProxyMiddleware({
      target: process.env.BACKEND_URL,
      changeOrigin: true,
    })
  );
  server.use(
    "/v1/front/api",
    createProxyMiddleware({
      target: process.env.BACKEND_URL,
      changeOrigin: true,
    })
  );
  server.use("/", express.static(path.join(__dirname, "../public/")));
  server.all("*", (req, res) => handle(req, res));
  server.listen(port, (err) => {
    if (err) throw err;
    console.log(
      `> Ready on http://${process.env.HOSTNAME}:${port} and production is ${dev}`
    );
  });
});
