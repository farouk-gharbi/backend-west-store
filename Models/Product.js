const mongoose = require('mongoose')

const productSchema = mongoose.Schema(
    {
        image : {type : String,  required : true},
        name : {type : String,  required : true},
        description : {type : String,  required : true},
        prix : {type : Number,  required : true},
        category : {
            type : String,
            required : true,
            enum : ['Laptop Gaming', 'Desktop Gaming', 'Accessories']
        }
    }
)

module.exports = mongoose.model('Product', productSchema)