const User = require('../Models/User')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Panier = require('../Models/Panier');


exports.SignUp = async(req, res)=>{
    try {
        const { email, password} = req.body

        const found = await User.findOne({email})

        if (found) {
            return res.status(400).send({errors : [{msg : "Email already exists"}]})
        }

        const account = new User(req.body)

        const saltRounds = 10;
        const salt = bcrypt.genSaltSync(saltRounds);
        const hashedPassword = bcrypt.hashSync(password, salt);

        account.password = hashedPassword

        await account.save()


        const cart = new Panier({owner :account._id, items :[],totalPrice:0})

        await cart.save()

        const payload = { id:  account._id }

        var token = jwt.sign(payload, process.env.privateKey);

        res.status(200).send({msg : "Account created", account, token})

    } catch (error) {
        res.status(500).send({errors : [{msg : "Could not create account"}]})
    }
}

exports.SignIn= async(req,res)=>{
    try {
        const {email, password} = req.body

        const found = await User.findOne({email})

        if (!found) {
            return res.status(400).send({errors : [{msg : "Wrong email"}]})
        }

        const matched = bcrypt.compareSync(password, found.password)


        if (!matched) {
            return res.status(400).send({errors : [{msg : "Wrong password"}]})
        }
        const payload = { id:  found._id }

        var token = jwt.sign(payload, process.env.privateKey);

        res.status(200).send({msg : "Connected", found, token})

    } catch (error) {
        res.status(500).send({errors : [{msg : "Could not loggin"}]})
    }
}
exports.UpdateUser=async(req,res)=>{
    try {
        const {id} = req.params

        await User.findByIdAndUpdate(id, {$set : req.body})

        res.status(200).send({errors : [{msg : "User updated successful"}]})

    } catch (error) {
        res.status(500).send({errors : [{msg : "Could not update user"}]})
    }
}
exports.DeleteUser = async(req, res)=>{
    try {
        const {id} = req.params
        await User.findByIdAndDelete(id)
        res.status(200).send({errors : [{msg : "User deleted successful"}]})
    } catch (error) {
        res.status(500).send({errors : [{msg : "Could not delete user"}]})
    }
}

exports.GetallUsers = async(req, res)=>{
    try {
        const users = await User.find()
        res.status(200).send({errors:[{msg:"List of all users"}], users})
    }
        catch (error) {
        res.status(500).send({errors : [{msg : "Could not get users"}]})
    }
}

exports.GetOneUser = async(req, res)=>{
    try {
        const {id} = req.params

        const found = await User.findById(id)

        res.status(200).send({errors : [{msg : "User found"}], found})

    } catch (error) {
        res.status(500).send({errors : [{msg : "Could not get user"}]})
    }
}

