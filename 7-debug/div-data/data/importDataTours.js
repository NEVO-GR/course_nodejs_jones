const mongoose = require('mongoose');
require('dotenv').config();
const fs = require('fs');
const Tour = require('../../models/tourModel');

const DB = process.env.DATABASE_URI.replace(
  '<PASSWORD>',
  process.env.PASSWORD_DB
);
mongoose.connect(DB).then(() => {
  console.log('connection to database');
});

// get tours data from tours-simple.json
const dataTours = JSON.parse(
  fs.readFileSync(`${__dirname}/tours-simple.json`, 'utf-8')
);

const importData = async () => {
  try {
    await Tour.create(dataTours);
    console.log('data imported successfully');
  } catch (err) {
    console.log(err);
  }
  process.exit();
};

const deleteData = async () => {
  try {
    await Tour.deleteMany();
    console.log('data deleted successfully');
  } catch (err) {
    console.log(err);
  }
  process.exit();
};

if (process.argv[2] === '--import') {
  importData();
} else if (process.argv[2] === '--delete') {
  deleteData();
}
