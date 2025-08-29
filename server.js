const express = require("express")
const app =express();
app.use(express.json())
const dotenv = require('dotenv');
const database = require("./db");
dotenv.config();
const port = 2000
const cors = require("cors");
app.use(cors());
const AgenceRoute=require("./Routes/AgenceRoute")
app.use('/Agence',AgenceRoute)
const ClientRoute=require("./Routes/ClientRoute")
app.use('/Client', ClientRoute)
const CommandeRoute= require("./Routes/CommandeRoute")
app.use('/Commande', CommandeRoute)
const authentificationRoute = require('./Routes/authentification')
app.use('/Client', authentificationRoute)
const FcatureRoute = require('./Routes/FcatureRoute')
app.use('/Facture',FcatureRoute)
app.listen(port,()=>{
    console.log(`Listinig to port on http:localhost:${port}`)
});


