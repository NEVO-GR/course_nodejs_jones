const express = require('express');
const morgan = require('morgan');

const app = express();

// 1) middlewares

app.use(express.json()); // without it the req.body return undefined
app.use(express.static(`${__dirname}/public`));

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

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
