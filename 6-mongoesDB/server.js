const mongoose = require('mongoose');
require('dotenv').config();
const app = require('./index');

console.log(app.get('env')); // NODE_ENV will show

const DB = process.env.DATABASE_URI.replace(
  '<PASSWORD>',
  process.env.PASSWORD_DB
);
mongoose.connect(DB).then(() => {
  console.log('connection to database');
});

const tourSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'A Tour Must Have A Name']
  },
  rating: {
    type: Number,
    default: 4.5
  },
  price: {
    type: Number,
    required: [true, 'A Tour Must Have A Price']
  }
});
const Tour = mongoose.model('Tour', tourSchema);

const newTour = new Tour({
  name: 'The Forest Hiker',
  rating: 4.7,
  price: 500
});
newTour
  .save()
  .then(doc => {
    console.log(doc);
  })
  .catch(err => {
    console.log('err: ' + err);
  });

app.listen(3000, () => {
  // eslint-disable-next-line no-console
  console.log('server is working in port 3000');
});
