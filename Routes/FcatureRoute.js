const FactureController = require("../Controllers/FactureController")
const express = require("express")
const route = express.Router();
route.post('/add', FactureController.createFacture)
route.get('/list',FactureController.listFacture)
route.delete('/delete/:id',FactureController.deleteFacture)
route.put('/update/:id',FactureController.updateFcature)
route.delete('/deleteAll',FactureController.deleteAllFcature)
module.exports=route;