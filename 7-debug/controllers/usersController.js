const User = require('./../models/userModel');
const AppError = require('./../utils/appError');
const catchAsync = require('./../utils/catchAsync');

//? ---------- Get All Users
const getAllUsers = catchAsync(async (req, res, next) => {
  const users = await User.find();
  res.status(500).json({
    // 500 => Internal Server Error
    status: 'success',
    data: {
      users
    }
  });
});

//? ---------- Get One User
const getOneUser = (req, res) => {
  res.status(500).json({
    status: 'error',
    message: 'This route is not yet defined!'
  });
};

//? ---------- Create a new user
const createNewUser = (req, res) => {
  res.status(500).json({
    status: 'error',
    message: 'This route is not yet defined!'
  });
};

//? ---------- update user
const updateUser = (req, res) => {
  res.status(500).json({
    status: 'error',
    message: 'This route is not yet defined!'
  });
};

//? ---------- delete user
const deleteUser = (req, res) => {
  res.status(500).json({
    status: 'error',
    message: 'This route is not yet defined!'
  });
};

module.exports = {
  getAllUsers,
  getOneUser,
  createNewUser,
  updateUser,
  deleteUser
};
