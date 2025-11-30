const tourModel = require('../models/tourModel');
const APIFeatures = require('./../utils/apiFeatures');

//? --------- Alias top cheap tours
const aliasTopCheap = (req, res, next) => {
  req.queryParse.sort = 'price,ratingAverage';
  req.queryParse.fields = 'name,ratingAverage,difficulty,summary,price';
  req.queryParse.limit = '5';
  // console.log(req.queryParse.sort, req.queryParse.fields, req.queryParse.limit);
  next();
};

//? --------- Get All Tours
const getAllTours = async (req, res) => {
  try {
    // // 1.1) Filtering
    // const queryObj = { ...req.queryParse };
    // const excludedFields = ['page', 'sort', 'limit', 'fields'];
    // excludedFields.forEach(e => delete queryObj[e]);

    // // 1.2) Advanced Filtering
    // let queryStr = JSON.stringify(queryObj);
    // queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);
    // // console.log(JSON.parse(queryStr));

    // const query = tourModel.find(JSON.parse(queryStr));

    // // 2) Sorting
    // if (req.queryParse.sort) {
    //   const sortBy = req.queryParse.sort.split(',').join(' ');
    //   query.sort(sortBy);
    // } else {
    //   query.sort('-createdAt _id'); // if there is no sort query it will sort by createdAt
    //   // i use _id للتشابهات
    // }

    // // 3) field limiting
    // if (req.queryParse.fields) {
    //   const fields = req.queryParse.fields.split(',').join(' ');
    //   query.select(fields);
    // } else {
    //   query.select('-__v'); // not show the field __v if not using fields in url
    //   // you can do some fields to not show as a default like password but using it in schema

    //   // /api/v1/tours?fields=-__v,-description => '-' for not show fields
    //   // /api/v1/tours?fields=name,description => for not show fields and ignore other
    // }

    // // 4) pagination
    // const page = req.queryParse.page * 1 || 1;
    // const limit = req.queryParse.limit * 1 || 10;
    // const skip = (page - 1) * limit;
    // query.skip(skip).limit(limit);

    // if (req.queryParse.page) {
    //   const numTours = await tourModel.countDocuments();
    //   if (skip >= numTours) throw new Error('This page does not exists');
    // }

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
  } catch (err) {
    res.status(404).json({
      status: 'fail',
      message: err.message
    });
  }
};

//? --------- GET One Tour
const getOneTour = async (req, res) => {
  try {
    // const tour = await tourModel.find({ _id: req.params.id });
    const tour = await tourModel.findById(req.params.id);

    res.status(200).json({
      status: 'success',
      data: {
        tour
      }
    });
  } catch (err) {
    res.status(404).json({
      status: 'fail',
      message: err.message
    });
  }
};

//? --------- Create A New Tour
const createNewTour = async (req, res) => {
  try {
    // the method 1
    // const newTour = new tourModel(req.body);
    // await newTour.save();

    // the method 2
    const newTour = await tourModel.create(req.body);

    res.status(201).send({
      // status 201 means "Created"
      status: 'success',
      data: {
        tour: newTour
      }
    });
  } catch (err) {
    res.status(400).json({
      status: 'fail',
      message: err.message
    });
  }
};

//? --------- Update A Tour
const updateTour = async (req, res) => {
  try {
    const tour = await tourModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // show the object after update 'without it, it will show the object before update'
      runValidators: true // it will run the validators
    });
    res.status(200).json({
      status: 'success',
      data: {
        tour
      }
    });
  } catch (err) {
    res.status(404).json({
      status: 'fail',
      message: err
    });
  }
};

//? --------- Delete A Tour
const deleteTour = async (req, res) => {
  try {
    await tourModel.findByIdAndDelete(req.params.id);

    res.status(204).json(null); // 204 means no content found using with delete
  } catch (err) {
    res.status(404).json({
      status: 'fail',
      message: err
    });
  }
  // console.log(req.requestTime);
};

const getTourStats = async (req, res) => {
  try {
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
  } catch (err) {
    res.status(404).json({
      status: 'fail',
      message: err
    });
  }
};

const GetMonthlyPlan = async (req, res) => {
  try {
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
  } catch (err) {
    res.status(404).json({
      status: 'fail',
      message: err
    });
  }
};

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
