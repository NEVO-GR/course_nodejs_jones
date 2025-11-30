const express =  require('express');
const app = express();
require('dotenv').config();
app.use(express.json());
const Product = require('./models/product');

// create using save method
// let newProduct = new Product({
//     name: 'mangooo',
//     price: 120,
//     // rating: 4.7
// })
// newProduct.save().then(doc => {
//     console.log(doc);
// }).catch(err => {
//     console.log(err.message);
// });

// create using create method
app.post('/api/v1/products', async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).json({
            status: 'success',
            message: 'product created',
            data: product
        });
    }catch(err) {
        res.status(400).json(
            {
                status: 'fail',
                message: err.message
            }
        )
    } 
})

app.get('/', (req, res) => {
    res.send('db connected');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`app is running on port ${port}`);
});