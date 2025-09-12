const fs = require("fs");
const superagent = require("superagent");

fs.readFile(__dirname + "/dog.txt", "utf-8", (err, data) => {
    console.log("Breed: " + data);
    superagent
        .get(`https://dog.ceo/api/breed/${String(data)}/images/random`)
        .end((err, data) => {
            console.log(data.body.message);
            fs.writeFile(
                __dirname + "/dog-img.txt",
                data.body.message,
                (err) => {
                    console.log("random image dog was saving.");
                }
            );
        });
});
