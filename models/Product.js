const mongoose = require('mongoose')

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        maxLength: [100, 'Product name cannot be more than 100 characters']
    },
    category:{
        type: String,
        required: [true, 'Product category is required'],
        trim: true,
    },
    price: {
        type: Number,
        required: true
    },
    inStock: {
        type: Boolean,
        required: true
    },
    ImageUrl:{
        type : String,
        required : true
    },
    publicId:{
        type: String,
        required: true
    },
})

module.exports = mongoose.model('Product', ProductSchema);