const Product = require('../Models/Product')

exports.AddProduct = async(req, res)=>{
    try {
      
        const newProduct = new Product(req.body)
        await newProduct.save()
        res.status(200).send({msg : "Product added successfully", product: newProduct})
    } catch (error) {
        res.status(500).send({errors:[{msg : "Server error"}]})
    }
}

exports.UpdateProduct = async(req, res)=>{
    try {
        const {id} = req.params

        await Product.findByIdAndUpdate(id, {$set : req.body})

        res.status(200).send({msg : "product updated"})


    } catch (error) {
        res.status(500).send( {errors:[{msg : "Could not update product"}]})
    }
}
exports.GetAllProducts =  async(req, res)=>{
    try {
        const products = await Product.find()

        res.status(200).send( {msg : "List of all products" , products})
    } catch (error) {
        res.status(500).send( {errors:[{msg : "Could not get products"}]})
    }
}

exports.GetOneProduct = async(req, res)=>{
    try {
        const {id} = req.params

        const found = await Product.findById(id)

        res.status(200).send(  {msg : "product found", product: found})

    } catch (error) {
        res.status(500).send( {errors: [{msg : "Could not get product"}]})
    }
}
exports.DeleteProduct = async(req, res)=>{
    try {
        const {id} = req.params

        await Product.findByIdAndDelete(id)

        res.status(200).send(  {msg : "product deleted successful"})
    } catch (error) {
        res.status(500).send({errors:[{msg : "Could not delete product"}]}) 
    }
}
