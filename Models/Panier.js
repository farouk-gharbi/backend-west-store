const mongoose = require('mongoose')

const panierSchema =  mongoose.Schema({
    owner: {
        type: mongoose.Types.ObjectId,
        ref: "User"
    },

    items: [
                {
            product: {
                type: mongoose.Schema.ObjectId,
                ref: "Product"
            },
            quantity: {
                type: Number
            },
            price: {
                type: Number
            }
        }
    ],
    totalPrice: {
        type: Number
    }
});

module.exports = mongoose.model("panier", panierSchema);