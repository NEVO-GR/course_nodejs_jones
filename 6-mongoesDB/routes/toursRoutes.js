const express = require('express');
const tourControllers = require('../controllers/toursController');

const router = express.Router();

router
  .route('/top-5-cheap')
  .get(tourControllers.aliasTopCheap, tourControllers.getAllTours);

router.route('/tour-stats').get(tourControllers.getTourStats);
router.route('/monthly-plan/:year').get(tourControllers.GetMonthlyPlan);

router
  .route('/')
  .get(tourControllers.getAllTours)
  .post(tourControllers.createNewTour);
router
  .route('/:id')
  .get(tourControllers.getOneTour)
  .patch(tourControllers.updateTour)
  .delete(tourControllers.deleteTour);

module.exports = router;
