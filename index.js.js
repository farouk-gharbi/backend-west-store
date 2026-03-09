const express = require('express')
const ConnectDB = require('./Config/ConnectDB')
const userRouter = require('./Routes/User')
const productRouter = require('./Routes/product')
const panierRouter = require('./Routes/Panier')
const commandeRouter = require('./Routes/Commande')
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"])
const cors = require('cors')


const app = express()

app.use(cors(
    {
        origin: 'https://vocal-hamster-b801af.netlify.app',
        credentials: true,
    }
))

require('dotenv').config()

ConnectDB()

app.use(express.json())

app.use('/api/product',productRouter)

app.use('/api/user',userRouter)

app.use('/api/panier',panierRouter)

app.use('/api/commande',commandeRouter)


app.listen(process.env.port, console.log(`Server is running on the port ${process.env.port}`))