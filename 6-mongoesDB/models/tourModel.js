const slugify = require('slugify');
// const validator = require('validator'); // we will use it to validate email
const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'A Tour Must Have A Name'],
      unique: true,
      trim: true,
      maxLength: [40, 'A tour name must have less or equal then 40 characters'],
      minLength: [
        5,
        'A tour name must have more than ore equal then 5 characters'
      ]
      // validate: [validator.isAlpha, 'the name must be string only'] // don't allow spaces
    },
    slug: String,
    duration: {
      type: Number,
      required: [true, 'A Tour Must have a duration']
    },
    ratingAverage: {
      type: Number,
      default: 4.5,
      min: [1, 'Rating must be above 1.0'],
      max: [5, 'Rating must be below 5.0']
    },
    ratingsQuantity: {
      type: Number,
      default: 0
    },
    maxGroupSize: {
      type: Number,
      required: [true, 'A Tour must have a group size']
    },
    difficulty: {
      type: String,
      required: 'A Tour must have a difficulty',
      enum: {
        values: ['easy', 'medium', 'difficult'],
        message: 'Difficulty is either: easy, medium, difficult'
      }
    },
    price: {
      type: Number,
      required: [true, 'A Tour Must Have A Price']
    },
    priceDiscount: {
      type: Number,
      validate: {
        validator: function(val) {
          // this only points to current doc on NEW document creation
          // not work on update
          return val < this.price;
        },
        message: 'Discount price ({VALUE}) should be below regular price'
      }
    },
    summary: {
      type: String,
      required: [true, 'A tour must have a summary'],
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    imageCover: {
      type: String,
      required: [true, 'A Tour must have a image cover']
    },
    images: [String],
    createdAt: {
      type: Date,
      default: Date.now(),
      select: false // for testing will not show createdAt when fetch data you can use it with password
    },
    startDates: [Date],
    secretTour: { type: Boolean, default: false }
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

tourSchema.virtual('durationWeaks').get(function() {
  return this.duration / 7;
});

// virtuals لا تظهر في قاعدة البيانت و لا يمكن التعديل عليها في التحكم
// وده وفقا لهيكيلية المنطق و البزنس بحيث هذه تكون مسؤله اكثر عن البزنس مش المنطق

// MIDDLEWARE OR PRE POST HOCKS
// DOCUMENT MIDDLEWARE: runs before and after .save() and .create() only;
tourSchema.pre('save', function(next) {
  this.slug = slugify(this.name, { lower: true });
  next();
});
// tourSchema.pre('save', function(next) { // will do before save doc
//   console.log(this);
//   next();
// });

// tourSchema.post('save', function(doc, next) { // will do after save doc
//   console.log(doc);
//   next();
// });

// QUERY MIDDLEWARE: runs before and after
// tourSchema.pre('find', function(next) { // work with .find() only not .findById() or another
tourSchema.pre(/^find/, function(next) {
  // work with any method start with .find
  this.find({ secretTour: { $ne: true } });

  this.start = Date.now();
  next();
});

tourSchema.post(/^find/, function(docs, next) {
  console.log(`=> Query Took ${Date.now() - this.start} ms`);
  next();
});

// AGGREGATION MIDDLEWARE
tourSchema.pre('aggregate', function(next) {
  this.pipeline().unshift({ $match: { secretTour: { $ne: true } } });
  console.log(this.pipeline());
  next();
});

module.exports = mongoose.model('Tour', tourSchema);
