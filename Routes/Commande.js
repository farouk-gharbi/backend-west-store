const express = require('express')
const { GetUserCommande,  DeleteCommande, AddCommande, Getallcommande, AcceptCommande } = require('../Controllers/Commande')
const { isAuth } = require('../Middlewares/isAuth')


const commandeRouter = express.Router()

commandeRouter.get('/addcommande',isAuth,AddCommande)

commandeRouter.get('/commandeuser/:id', isAuth, GetUserCommande)

commandeRouter.get('/getallcommande',  Getallcommande)

commandeRouter.delete('/deletecommande/:id',  DeleteCommande)

commandeRouter.put('/acceptcommande/:id', AcceptCommande)


module.exports = commandeRouter