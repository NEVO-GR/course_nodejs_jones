const express = require('express');
const morgan = require('morgan');
const qs = require('qs');

const AppError = require('./utils/appError');
const globalErrorHandler = require('./controllers/errorController');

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

// 404 not found page (handling not handling routes)
app.use((req, res, next) => {
  //? the first try
  // res.status(404).json({
  //   status: 'fail',
  //   message: `page not found in path: ${req.originalUrl}`
  // });

  //? the second try
  // const err = new Error(`page not found in path: ${req.originalUrl}`);
  // err.statusCode = 404;
  // err.status = 'fail';

  // when i but the param in next, express will ignore all middleware and go to global error handling
  // next(err);

  //? the last try and the best
  next(new AppError(`page not found in path: ${req.originalUrl}`, 404));
});

// global error handling
// when i use 4 params the express will know it is global error handling
app.use(globalErrorHandler);

// 4) start The server
module.exports = app;
