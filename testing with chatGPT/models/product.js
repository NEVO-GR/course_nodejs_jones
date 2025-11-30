const mongoose = require('mongoose');

const uri = process.env.DATABASE_URI.replace('<db_password>', process.env.PASSWORD_DB)
mongoose.connect(uri)
.then(() => console.log('DB connected'))
.catch(err => console.log(`DB connection error: ${err.message}`));

// create a simple schema
// const productSchema = new mongoose.Schema({
//     name: String,
//     price: Number,
//     rating: Number,
// })
// const Product = mongoose.model('Product', productSchema)

// create a product with validation
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        unique: true, // cant add a message generate by itself
        required: [true, 'Product name is required'],
        trim: true,
        minLength: [3, 'Product name must be at least 3 characters'],
        maxLength: [100, 'Product name cannot exceed 100 characters'],
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0, 'Price cannot be negative'],
    },
    rating: {
        type: Number,
        default: 4.5,
    },
}, { timestamps: true });


module.exports = mongoose.model('Product', productSchema);