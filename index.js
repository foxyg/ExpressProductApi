require('dotenv').config()
const express = require('express');
const productRoutes = require('./routes/product-route');
const authRoutes = require('./routes/auth-route');

const app = express();

app.use(express.json())

app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);


const PORT = process.env.PORT || 3000

app.listen(PORT, ()=> {
    console.log(`Server is now running on port ${PORT}`);
})