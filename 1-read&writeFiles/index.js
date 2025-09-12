const fs = require("fs");

// ----------- blocking, synchronous way ---------------

// readFileSync: it is synchronous it block the code until it is finishing excute
// const text = fs.readFileSync("./txt.txt", "utf-8");
// const textBuffer = fs.readFileSync("./txt.txt"); // when you delete the encode it will return the buffer
// console.log(text);
// /*
// hi this is test file to test the function fs.readFileSync()
// */
// console.log(textBuffer);
// /*
// <Buffer 68 69 20 74 68 69 73 20 69 73 20 74 65 73 74 20 66 69 6c 65 20 74 6f 20 74 65 73 74 20 74 68 65 20 66 75 6e 63 74 69 6f 6e 20 66 73 2e 72
// 65 61 64 46 ... 9 more bytes>
// */
// const outText = `this is what we know about readFileSync(): => ${text},\n created At: ${Date.now()}`;
// fs.writeFileSync("./outputText.txt", outText);
// console.log("file was written.");

// ----------- non-blocking, Asynchronous way ---------------
fs.readFile("./read.txt", "utf-8", (err, data1) => {
    // without encoding it will return buffer hex
    // you should care about errs use error for every callback
    if (err) return console.log("error: " + err);
    fs.readFile(`./${data1}.txt`, "utf-8", (err, data2) => {
        if (err) return console.log("error: " + err);
        fs.readFile("./txt.txt", "utf-8", (err, data3) => {
            if (err) return console.log("error: " + err);
            fs.writeFile("./final.txt", `${data2}\n${data3}`, (err) => {
                if (err) return console.log("error: " + err);
                console.log("file has been written");
            });
        });
    });
});

console.log("will show first");
