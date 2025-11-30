const mongoose = require('mongoose');
require('dotenv').config();
const app = require('./index');

// console.log(app.get('env')); // NODE_ENV will show

//? catch the error its come from synchronous code without try/catch
// should put it in the first of the app
process.on('uncaughtException', error => {
  console.log(error.name, error.message);
  console.log('UNCAUGHT EXCEPTION, Shutting down...');
  process.exit(1);
});

const DB = process.env.DATABASE_URI.replace(
  '<PASSWORD>',
  process.env.PASSWORD_DB
);
mongoose.connect(DB).then(() => {
  console.log('connection to database');
});

const server = app.listen(3000, () => {
  // eslint-disable-next-line no-console
  console.log('server is working in port 3000');
});

//? global catch to promise rejection (Async)
process.on('unhandledRejection', error => {
  console.log(error.name, error.message);
  console.log('\x1b[31mUNHANDLED REJECTION,\x1b[33m Shutting down...'); // \x1b[33m yellow color
  server.close(() => {
    process.exit(1);
  }); // to close the server first(steel open until finish of processes that pending or waiting) then close the application
});
// server.close() → يسمح للطلبات اللي شغالة تكمل
// process.exit(1) → يوقف التطبيق بخطأ (status 1 = error)
