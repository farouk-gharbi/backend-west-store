const express = require('express')

const { AddProduct, GetAllProducts, GetOneProduct, UpdateProduct, DeleteProduct } = require('../Controllers/product')
const { validProduct,Validation } = require('../Middlewares/Validator')


const productRouter = express.Router()

productRouter.post('/addProduct',validProduct,Validation ,AddProduct)


productRouter.get('/getAllProducts',GetAllProducts)


productRouter.get('/getOneProduct/:id',GetOneProduct)


productRouter.put('/updateProduct/:id',UpdateProduct)


productRouter.delete('/deleteProduct/:id',DeleteProduct)



module.exports = productRouter