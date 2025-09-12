const express = require('express');
const tourControllers = require('../controllers/toursController');

const router = express.Router();

router.param('id', tourControllers.checkID);

router
  .route('/')
  .get(tourControllers.getAllTours)
  .post(tourControllers.checkBody, tourControllers.createNewTour);
router
  .route('/:id')
  .get(tourControllers.getOneTour)
  .patch(tourControllers.updateTour)
  .delete(tourControllers.deleteTour);

module.exports = router;

// the first way
// app.get("/api/v1/tours", getAllTours);
// app.post("/api/v1/tours", createNewTour);
// // app.get("/api/v1/tours/:id/:name/:age") // id,name is require, age is optional
// app.get("/api/v1/tours/:id", getOneTour);
// app.patch("/api/v1/tours/:id", updateTour);
// app.delete("/api/v1/tours/:id", deleteTour);
