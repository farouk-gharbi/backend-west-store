const Panier = require("../Models/Panier")

exports.GetUserPanier = async(req, res)=>{
    try {

        const found = await Panier.findOne({owner : req.user._id}).populate("owner").populate("items.product")
        res.status(200).send(  {msg : "panier found", panier: found})

    } catch (error) {
        res.status(500).send( {errors: [{msg : "Could not get panier"}]})
    }
}

exports.UpdatePanier = async(req, res)=>{
    try {
        const {id} = req.params

        const cart = await Panier.findOne({owner : id}).populate("items.product")


        const productId = String(req.body.product)
        const qty = Number(req.body.quantity) || 1
        const local = req.body.local

        
        if (!cart) {
            const newCart = new Panier({ owner: id, items: [{ ...req.body, product: productId, quantity: qty }] })
            await newCart.save()
            return res.status(201).send({ msg: "panier created", panier: newCart })
        }

        let upItems
        const foundIndex = cart.items.findIndex((el) => String(el.product._id) === productId)
        console.log(foundIndex)

        if (foundIndex !== -1) {
            upItems = cart.items.map((el) =>
                String(el.product._id) === productId && local == 'add'
                    ? { ...(el.toObject ? el.toObject() : el), quantity: (el.quantity || 0) + qty,price : el.product.prix * (el.quantity + qty )}
                  :  String(el.product._id) === productId && local == 'upp' ?
                   { ...(el.toObject ? el.toObject() : el), quantity: qty,price : el.product.prix * qty }
                    : el
            )
        } else {
            upItems = [...cart.items, { ...req.body, product: productId, quantity: qty }]
        }

        upItems = upItems.filter(i => i.quantity && i.quantity > 0)

        const initialValue = 0;
        const sumWithInitial = upItems.reduce(
        (accumulator, currentValue) => accumulator + currentValue.price,
        initialValue,[]
        );
        const updated = await Panier.findByIdAndUpdate(cart._id, { $set: { items: upItems , totalPrice: sumWithInitial} }, { new: true })

        res.status(200).send({ msg: "panier updated", panier: updated })

    } catch (error) {
        res.status(500).send( {errors: [{msg : "Could not get panier"}]})
    }
}

exports.DeletePanier = async(req, res)=>{
    try {
        const {id} = req.params
        const cart = await Panier.findOne({owner : id})
        if (!cart) {
            return res.status(400).send({ errors: [{ msg: "panier not found" }] })
        }
        await Panier.findByIdAndDelete(cart._id)
        res.status(200).send({ msg: "panier deleted" })
    } catch (error) {
        res.status(500).send( {errors: [{msg : "Could not delete panier"}]})
    }

}

exports.DeleteonePanier = async(req, res)=>{
    try {
        const {id} = req.params
        const cart = await Panier.findOne({owner : id}).populate("items.product")
        if (!cart) {
            return res.status(400).send({ errors: [{ msg: "panier not found" }] })
        }
        const productId = String(req.body.product)
        const upItems = cart.items.filter((el) => String(el.product._id) !== productId)

        const initialValue = 0;
        const sumWithInitial = upItems.reduce(
        (accumulator, currentValue) => accumulator + currentValue.price,
        initialValue,[]
        );
        const updated = await Panier.findByIdAndUpdate(cart._id, { $set: { items: upItems , totalPrice: sumWithInitial} }, { new: true })
        res.status(200).send({ msg: "panier updated", panier: updated })
    } catch (error) {
        res.status(500).send( {errors: [{msg : "Could not get panier"}]})
    }
}
