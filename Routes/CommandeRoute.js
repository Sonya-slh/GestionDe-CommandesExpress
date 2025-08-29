const CommandeController=require("../Controllers/CommandeControler")
const express=require("express")
const route = express.Router();
route.post("/add", CommandeController.createCommande)
route.get("/list",CommandeController.listCommande)
route.delete("/delete/:id",CommandeController.deleteCommande)
route.put("/update/:id",CommandeController.updateCommande)
route.delete("/deleteAll",CommandeController.deleteAllCommande)
module.exports=route;