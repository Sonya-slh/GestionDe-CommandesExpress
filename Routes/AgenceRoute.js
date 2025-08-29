const AgenceController= require("../Controllers/AgenceControllers")
const express=require("express")
const route = express.Router()
route.post("/add", AgenceController.createAgence)
route.get("/list",AgenceController.listAgence)
route.delete("/delete/:id",AgenceController.deletAgence)
route.put("/update/:id", AgenceController.updateAgence)
module.exports=route;