const fs = require("fs");
const http = require("http");
const url = require("url");

const replaceTemplate = require("./modules/replaceTemplate");

// sometime we use sync function and not reduce the performance but actuly make it better,
// like when i use readFile, i written it on global (top level code),
// mean it execute for one time when the server is started only.
const data = fs.readFileSync(__dirname + "/data.json", "utf-8");
// console.log(data)
const dataObj = JSON.parse(data);

// read templates
const tempOverview = fs.readFileSync(
    __dirname + "/templates/overview.html",
    "utf-8"
);
const tempProduct = fs.readFileSync(
    __dirname + "/templates/product.html",
    "utf-8"
);
const tempCard = fs.readFileSync(__dirname + "/templates/card.html", "utf-8");

const server = http.createServer((req, res) => {
    const { pathname, query } = url.parse(req.url, true);
    // console.log(url.parse(req.url, true));

    // Overview Page
    if (pathname === "/" || pathname === "/overview") {
        //  لا يفضل استخدامها في هذا المكان لان في كل مره يتم فتح المسار يقوم بقراء الملف و استخراج البيانات منه
        //  لذلك يفضل وضعة في اعلي الصفحة بحيث يتم قرائته مره واحده
        // fs.readFile(__dirname + '/data.json', 'utf-8', (error, data) => {
        //     if(!error) {
        //         res.writeHead(200, {"content-type": "application/json"})
        //         res.end(data);
        //     }else {
        //         console.log(error)
        //     }
        // })

        const cardsHTML = dataObj
            .map((el) => replaceTemplate(tempCard, el))
            .join("");

        const output = tempOverview.replace("<%PRODUCT_CARDS%>", cardsHTML);

        res.writeHead(200, { "content-type": "text/html" });
        res.end(output);

        // Product Page
    } else if (pathname === "/product") {
        const product = dataObj[query.id];
        const output = replaceTemplate(tempProduct, product);

        res.writeHead(200, { "content-type": "text/html" });
        res.end(output);
        // API
    } else if (pathname === "/api") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(data);

        // Not Found Page
    } else {
        res.writeHead(404, { "content-type": "text/html" });
        res.end("this page not found");
    }
});

server.listen(3000, () => {
    console.log("server has been connected.");
});
