const express = require('express');
const userControllers = require('../controllers/usersController');

const router = express.Router();

router
  .route('/')
  .get(userControllers.getAllUsers)
  .post(userControllers.createNewUser);
router
  .route('/:id')
  .get(userControllers.getOneUser)
  .patch(userControllers.updateUser)
  .delete(userControllers.deleteUser);

module.exports = router;
