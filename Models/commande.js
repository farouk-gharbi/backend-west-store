const mongoose = require('mongoose')

const commandeSchema =  mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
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
    },
    status : {
        type : String,
        default : "Pending"
    }
});

module.exports = mongoose.model("commande", commandeSchema);