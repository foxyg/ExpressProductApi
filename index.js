require('dotenv').config()
const express = require('express')

const app = express();

app.use(express.json())

//initializing the array of products object
const products = [
    {
        id: 1,
        label: 'Product 1'
    },
    {
        id: 2,
        label: 'Product 2'
    }
]

app.get('/', (req, res)=>{
    res.send("Welcome to the home page");
})

//get all the products
app.get('/products', (req, res)=>{
    try{
        res.json(products);
    }catch(e){
        console.log(e, "")
        res.status(500).json({
            success: false,
            message: "something went wrong"
        })
    }
    
})

//get single product by Id
app.get('/products/:id', async (req,res)=>{
    try{
        const productId = parseInt(req.params.id)

        const singleProduct = await products.find(product => product.id === productId);

        if(!singleProduct){
            res.status(404).json({
                success: false,
                message: "cannot find product with the specified id"
            })
        }

        res.status(200).json({
            success: true,
            data: singleProduct
        });
    }catch(e){
        console.log(e, "")
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
    
})

//create a product
app.post('/addProduct', async (req, res)=>{
    try{
        const newProduct = {
            id: Math.floor(Math.random() * 100),
            label: `Product ${Math.floor(Math.random() * 100)}`
        }
        // const newProductFormData = req.body
        await products.push(newProduct)

        res.status(200).json({
            success: true,
            message: 'New product added successfully',
            data: newProduct
        })

    }catch(e){
        console.log(e, "")
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
})

//update a product
app.put('/updateProduct/:id', (req,res)=>{
    try{
        const productId = parseInt(req.params.id)
        const { label } = req.body

        const index = products.findIndex(u => u.id === productId)
        //console.log(findCurrentProduct);

        if(index === -1){
            res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        products[index] = {
            ...products[index],
            label
        }
        
        res.status(200).json({
            success:true,
            message: `Product with ID ${req.params.id} updated successfully`,
            data: products[index]
        })

    }catch(e){
        console.log(e, "")
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
})


//delete a product
app.delete('/deleteProduct/:id', (req,res)=>{
    try{
        const productId = parseInt(req.params.id)
        const findIndex = products.findIndex(product=>product.id===productId);

        if(findIndex !== -1){
            const deletedProduct = products.splice(findIndex, 1)
            res.status(200).json({
                success: true,
                message: "Product deleted successfully",
                data: deletedProduct[0]
            })
        }else{
            res.status(404).json({
                success: false,
                message: "Product not found",
            })
        }

    }catch(e){
        console.log(e, "")
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
})


const PORT = process.env.PORT || 3000

app.listen(PORT, ()=> {
    console.log(`Server is now running on port ${PORT}`);
})