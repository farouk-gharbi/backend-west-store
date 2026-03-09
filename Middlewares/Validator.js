const { body , validationResult } = require('express-validator');

exports.validSignUp = [
    body('email', 'Wrong email format').isEmail(),
    body('password', 'Your password must contain 8 char').isLength({min : 8})
]

exports.validSignIn = [
    body('email', 'Wrong email format').isEmail(),
    body('password', 'Your password must contain 8 char').isLength({min : 8})
]

exports.validUpdate =[
    body('name', 'Your name must contain at least 3 char and alphabetic').isLength({min : 3}).isAlpha(),
    body('email', 'Wrong email format').isEmail()
]

exports.validProduct = [
    body('name', 'Your name must contain at least 3 char and alphabetic').isLength({min : 3}),
    body('prix', 'Your price must be a number').isNumeric(),
    body('description', 'Your description must contain at least 3 char').isLength({min : 3}),
    body('image','Your description must contain at least 3 char').isLength({min : 3})
]



exports.Validation=(req, res, next)=>{
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).send(errors)
    }
    next()
}
