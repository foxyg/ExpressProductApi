const Product = require('../models/Product');
const { uploadToCloudinary } = require('../helpers/cloudinaryHelper');
const fs = require('fs')

const home = async (req, res) => {
    res.send("Welcome to the home page");
}

//get all the products
const getAllProducts = async (req, res) => {
    try {
        const getAllProducts = await Product.find({})

        res.status(200).json({
            success: true,
            data: getAllProducts
        });
    } catch (e) {
        console.log(e, "")
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}


//get single product by Id
const getProductById = async (req, res) => {
    try {
        const productId = req.params.id

        const singleProduct = await Product.findById(productId);

        if (!singleProduct) {
            res.status(404).json({
                success: false,
                message: "Cannot find product with the specified id"
            })
        }

        res.status(200).json({
            success: true,
            data: singleProduct
        });
    } catch (e) {
        console.log(e, "")
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }

}

//create a product
const createProduct = async (req, res) => {
    try {
        const { name, category, price, inStock } = req.body;

        //check if product already exists in the database
        const checkExistingProduct = await Product.findOne({ name });

        if (checkExistingProduct) {
            res.status(401).json({
                success: false,
                message: "Product with the specified name already exist"
            })
        }

        //check if the file is missing
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'File is required. Please add an image'
            })
        }
        //upload to cloudinary
        const { ImageUrl, publicId } = await uploadToCloudinary(req.file.path)

        const createNewProduct = new Product({
            name,
            category,
            price,
            inStock,
            ImageUrl,
            publicId
        })

        await createNewProduct.save();

        //delete the file from local storage
        fs.unlinkSync(req.file.path)

        res.status(200).json({
            success: true,
            message: 'New product added successfully',
            data: createNewProduct
        })

    } catch (e) {
        console.log(e, "")
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}

//update a product
const updateProduct = async (req, res) => {
    try {
        const productId = req.params.id
        const updateProductFormData = req.body;
        const updatedProduct = await Product.findByIdAndUpdate(productId, updateProductFormData, {
            new: true
        })

        if (!updatedProduct) {
            res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        res.status(200).json({
            success: true,
            message: `Product with ID ${req.params.id} updated successfully`,
            data: updatedProduct
        })

    } catch (e) {
        console.log(e, "")
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}

//delete a product
const deleteProduct = async (req, res) => {
    try {
        const getCurrentProductId = req.params.id
        const deleteProduct = await Product.findByIdAndDelete(getCurrentProductId);

        if (deleteProduct) {
            res.status(200).json({
                success: true,
                message: "Product deleted successfully",
                data: deleteProduct
            })
        } else {
            res.status(404).json({
                success: false,
                message: "Product not found",
            })
        }

    } catch (e) {
        console.log(e, "")
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}

module.exports = {
    home,
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
}