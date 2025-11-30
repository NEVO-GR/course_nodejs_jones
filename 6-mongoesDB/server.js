const mongoose = require('mongoose');
require('dotenv').config();
const app = require('./index');

// console.log(app.get('env')); // NODE_ENV will show

const DB = process.env.DATABASE_URI.replace(
  '<PASSWORD>',
  process.env.PASSWORD_DB
);
mongoose.connect(DB).then(() => {
  console.log('connection to database');
});

app.listen(3000, () => {
  // eslint-disable-next-line no-console
  console.log('server is working in port 3000');
});
