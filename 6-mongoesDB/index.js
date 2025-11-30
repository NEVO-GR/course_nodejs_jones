const express = require('express');
const morgan = require('morgan');
const qs = require('qs');

const app = express();

// 1) middlewares

app.use(express.json()); // without it the req.body return undefined
app.use(express.static(`${__dirname}/public`));

// for using morgan
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}
// for using qs lib to analisys the query
app.use(async (req, res, next) => {
  const { query } = req._parsedUrl;
  const testParse = qs.parse(query);
  req.queryParse = testParse;
  next();
});

// app.use((req, res, next) => {
//     console.log("this message it's from middleware... 😪");
//     req.requestTime = new Date().toISOString();
//     next();
// });

// 3) routers
const tourRouter = require('./routes/toursRoutes');
const userRouter = require('./routes/usersRoutes');

// mountain routers
app.use('/api/v1/tours', tourRouter);
app.use('/api/v1/users', userRouter);

// 4) start The server
module.exports = app;
