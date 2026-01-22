require('dotenv').config()
const express = require('express');
const productRoutes = require('./routes/product-route');
const authRoutes = require('./routes/auth-route');
const externalRoutes = require('./routes/externalData-route')
const connectToDb = require('./database/db')

const app = express();

connectToDb();

app.use(express.json())

app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/data', externalRoutes);


const PORT = process.env.PORT || 3000

app.listen(PORT, ()=> {
    console.log(`Server is now running on port ${PORT}`);
})