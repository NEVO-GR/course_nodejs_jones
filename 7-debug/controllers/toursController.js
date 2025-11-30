const tourModel = require('../models/tourModel');
const APIFeatures = require('./../utils/apiFeatures');
const catchAsync = require('./../utils/catchAsync');
const AppError = require('./../utils/appError');

//? --------- Alias top cheap tours
const aliasTopCheap = (req, res, next) => {
  req.queryParse.sort = 'price,ratingAverage';
  req.queryParse.fields = 'name,ratingAverage,difficulty,summary,price';
  req.queryParse.limit = '5';
  // console.log(req.queryParse.sort, req.queryParse.fields, req.queryParse.limit);
  next();
};

//? --------- Get All Tours
const getAllTours = catchAsync(async (req, res, next) => {
  // execute query
  const features = new APIFeatures(tourModel.find(), req.queryParse)
    .filter()
    .sort()
    .limitFields()
    .paginate();
  const tours = await features.query;

  // send response
  res.json({
    // using format Jsend
    status: 'success',
    results: tours.length, // to show how many tours do you have its good but its optional
    data: {
      tours
    }
  });
});

//? --------- GET One Tour
const getOneTour = catchAsync(async (req, res, next) => {
  // const tour = await tourModel.find({ _id: req.params.id });
  const tour = await tourModel.findById(req.params.id);

  if (!tour) {
    return next(new AppError('no tour found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      tour
    }
  });
});

//? --------- Create A New Tour
const createNewTour = catchAsync(async (req, res, next) => {
  const newTour = await tourModel.create(req.body);

  res.status(201).send({
    // status 201 means "Created"
    status: 'success',
    data: {
      tour: newTour
    }
  });
});

//? --------- Update A Tour
const updateTour = catchAsync(async (req, res, next) => {
  const tour = await tourModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true, // show the object after update 'without it, it will show the object before update'
    runValidators: true // it will run the validators
  });

  if (!tour) {
    return next(new AppError('no tour found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      tour
    }
  });
});

//? --------- Delete A Tour
const deleteTour = catchAsync(async (req, res, next) => {
  const tour = await tourModel.findByIdAndDelete(req.params.id);

  if (!tour) {
    return next(new AppError('no tour found with that ID', 404));
  }

  res.status(204).json(null); // 204 means no content found using with delete
});

const getTourStats = catchAsync(async (req, res, next) => {
  const stats = await tourModel.aggregate([
    {
      $match: { ratingAverage: { $gte: 4.5 } }
    },
    {
      $group: {
        // _id: null, // mean group all together
        // _id: { $toUpper: '$difficulty' }, // group by difficulty and make it uppercase
        _id: '$difficulty',
        countTours: { $sum: 1 },
        numRatings: { $sum: '$ratingsQuantity' },
        maxRate: { $max: '$ratingAverage' }, // لتظهر الفرق بين النص و الخصائص
        minRate: { $min: '$ratingAverage' },
        avgRating: { $avg: '$ratingAverage' },
        avgPrice: { $avg: '$price' }
      }
    },
    {
      $sort: { numRatings: 1 }
    }
    // {
    //   $match: { _id: { $ne: 'easy' } }
    // }
  ]);

  res.json({
    status: 'success',
    stats
  });
});

const GetMonthlyPlan = catchAsync(async (req, res, next) => {
  const year = req.params.year * 1;

  const plan = await tourModel.aggregate([
    {
      $unwind: '$startDates'
    },
    {
      $match: {
        startDates: {
          $gte: new Date(`${year}-01-01`),
          $lte: new Date(`${year}-12-31`)
        }
      }
    },
    {
      $group: {
        _id: { $month: '$startDates' },
        numToursStart: { $sum: 1 },
        tours: { $push: '$name' }
      }
    },
    {
      $addFields: { month: '$_id' }
    },
    {
      $project: {
        _id: 0
      }
    },
    {
      $sort: { numToursStart: -1 }
    },
    {
      $limit: 12
    }
  ]);

  res.json({
    status: 'success',
    length: plan.length,
    data: {
      plan
    }
  });
});

module.exports = {
  getAllTours,
  getOneTour,
  createNewTour,
  updateTour,
  deleteTour,
  aliasTopCheap,
  getTourStats,
  GetMonthlyPlan
};
