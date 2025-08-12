var path = require("path");
var url = require("url");
var Freemarker = require("freemarker.js");
var express = require("express");

const dirname = __dirname;
// console.log(dirname)
const fm = new Freemarker({
  viewRoot: path.join(dirname, "..")
});

const app = express();

app.get("/static/tpls/:name", (req, resp) => {
  fm.render(
    url.parse(req.url).pathname,
    JSON.parse(decodeURIComponent(req.query.data)),
    (err, html, output) => {
      resp.header("content-type", "text/html");
      if (err) {
        resp.status(500);
        resp.end(`
          <html>
            <head>
              <title>模板编译出错</title>
            </head>
            <body>
            <pre>${output}</pre>
            </body>
          </html>
        `);
        return;
      }
      resp.send(html);
    }
  );
});

app.use("/", express.static(path.join(dirname, "..", "static")));

app.listen(8080, () => {
  console.log("Listen on http://localhost:8444");
});
