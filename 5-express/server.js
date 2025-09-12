require('dotenv').config();
const app = require('./index');
// require("dotenv").config({ path: "./.env" });
// everything not express don't written it in app.js or index.js you can written it here in server.js
// console.log(app.get("env")); // NODE_ENV will show
// console.log(process.env);

app.listen(3000, () => {
  // eslint-disable-next-line no-console
  console.log('server is working in port 3000');
});
