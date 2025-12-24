

const express = require('express');
const  cors=require('cors');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors( {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use('/auth', require('./routes/auth.routes'));
app.use('/products', require('./routes/product.routes'));
app.use('/categories', require('./routes/category.routes'));

app.get('/', (req, res) => {
    res.send('Hello, World!');
});



module.exports = app;
