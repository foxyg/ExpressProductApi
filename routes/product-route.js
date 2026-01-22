const express = require('express')
const {
    home, 
    getAllProducts, 
    getProductById, 
    createProduct, 
    updateProduct, 
    deleteProduct
} = require('../controllers/product-controller');
const authMiddleware = require('../middleware/auth-middleware');
const adminMiddleware = require('../middleware/admin-middleware');
const uploadMiddleware = require('../middleware/upload-middleware')

const router = express.Router();

//home page
router.get('/', home);
router.get('/get', authMiddleware, getAllProducts);
router.get('/:id', authMiddleware, getProductById);
router.post('/addProduct', authMiddleware, adminMiddleware, uploadMiddleware.single("image"),  createProduct)
router.put('/updateProduct/:id', authMiddleware, adminMiddleware, updateProduct);
router.delete('/deleteProduct/:id', authMiddleware, adminMiddleware, deleteProduct);


module.exports = router;