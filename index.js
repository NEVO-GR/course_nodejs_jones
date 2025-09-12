const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {
    const pathName = req.url;
    if (pathName == "/" || pathName == "/overview") {
        res.end("this is OVERVIEW");
    } else if (pathName == "/product") {
        res.writeHead(200, {
            "content-type": "text/html",
        });
        res.end("<h1>this is PRODUCT</h1>");
    } else {
        res.writeHead(404, {
            "content-type": "text/html",
            "my-own-header": "hi",
        });
        res.end("error 404, page not found");
    }
});
server.listen(3000, "localhost", () => {
    console.log("server start working on port 3000");
});
