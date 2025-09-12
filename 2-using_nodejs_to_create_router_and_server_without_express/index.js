const fs = require("fs");
const http = require("http");
// const url = require("url");

const server = http.createServer((req, res) => {
    // console.log(req.url); // it give me the url path we use in the browser 
    // res.end("hello world") // test to send some text

    if(req.url === "/products" || req.url === "/") {
        res.end("welcome to products page");
    }else if(req.url === "/overview") {
        res.end("welcome to overview page");
    }else {
        // using statusCode 404 for the page not found
        // you should made heads before we send
        res.writeHead(404, {
            "Content-Type": "text/html", // tell the browser what type of data i send (you can make it small case)
            "this_my_header": "hi", // you can use your own head  // we use it for send meta data about response
        }) 
        res.end("this page not found");
    }
})

server.listen(3000, "localhost", () => {
    console.log("server has been connected.")
})

// - in the server you can't open a folder or file using path this not work
//      it work when we using routers only.