const express = require('express')
const { GetUserPanier, UpdatePanier, DeletePanier, DeleteonePanier} = require('../Controllers/Panier')
const { isAuth } = require('../Middlewares/isAuth')


const panierRouter = express.Router()


panierRouter.get('/panieruser',isAuth,  GetUserPanier)

panierRouter.put('/updatepanier/:id',  UpdatePanier)

panierRouter.delete('/deletepanier/:id',  DeletePanier)

panierRouter.delete('/deleteonepanier/:id',  DeleteonePanier)




module.exports = panierRouter