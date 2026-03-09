const express = require('express')
const { SignUp, SignIn,  DeleteUser,GetallUsers , GetOneUser, UpdateUser } = require('../Controllers/User')
const { validSignUp, Validation, validSignIn, validUpdate} = require('../Middlewares/Validator')
const { isAuth } = require('../Middlewares/isAuth')

const userRouter = express.Router()


userRouter.post('/SignUp', validSignUp, Validation,SignUp)

userRouter.post('/SignIn', validSignIn, Validation, SignIn)

userRouter.put('/UpadateUser/:id', validUpdate,Validation,UpdateUser)

userRouter.delete('/DeleteUser/:id', DeleteUser)

userRouter.get('/CurrentUser', isAuth, (req, res)=> res.send(req.user))

userRouter.get('/GetAllUsers', GetallUsers)

userRouter.get('/GetOneUser/:id', GetOneUser)

module.exports = userRouter
