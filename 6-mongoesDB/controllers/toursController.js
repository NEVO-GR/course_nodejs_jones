const fs = require('fs');

const tours = JSON.parse(
  fs.readFileSync(`${__dirname}/../div-data/data/tours-simple.json`)
);

//? --------- Get All Tours
const getAllTours = (req, res) => {
  res.json({
    // using format Jsend
    status: 'success',
    results: tours.length, // to show how many tours do you have its good but its optional
    data: {
      tours
    }
  });
};

//? --------- GET One Tour
const getOneTour = (req, res) => {
  const id = req.params.id * 1;
  const tour = tours.find(el => el.id === id);

  res.status(200).json({
    status: 'success',
    data: {
      tour
    }
  });
};

//? --------- Create A New Tour
const createNewTour = (req, res) => {
  // console.log(req.body);

  const newId = tours[tours.length - 1].id + 1;
  const newTour = Object.assign({ id: newId }, req.body);

  tours.push(newTour);

  fs.writeFile(
    `${__dirname}/div-data/data/tours-simple.json`,
    JSON.stringify(tours),
    () => {
      res.status(201).send({
        // status 201 means "Created"
        status: 'success',
        data: {
          tour: newTour
        }
      });
    }
  );
};

//? --------- Update A Tour
const updateTour = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      tour: '< Updated Tour Here... >'
    }
  });
};

//? --------- Delete A Tour
const deleteTour = (req, res) => {
  // console.log(req.requestTime);
  res.status(204).json(null); // 204 means no content found using with delete
};

//? -------- validation
const checkID = (req, res, next, val) => {
  const id = req.params.id * 1;
  const tour = tours.find(el => el.id === id);

  if (!tour) {
    return res.status(404).json({
      status: 'fail',
      message: 'Invalid Id'
    });
  }

  next();
};

const checkBody = (req, res, next) => {
  const { name, price } = req.body;
  if (!name || !price) {
    return res.status(400).json({
      // 400 means bad request
      status: 'fail',
      message: 'check for data were you sending'
    });
  }
  next();
};

module.exports = {
  getAllTours,
  getOneTour,
  createNewTour,
  updateTour,
  deleteTour,
  checkID,
  checkBody
};
