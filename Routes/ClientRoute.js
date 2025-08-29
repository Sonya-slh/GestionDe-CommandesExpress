const ClienController= require("../Controllers/ClientController")
const express=require("express")
const route=express.Router();
route.post("/add", ClienController.createClient)
route.get("/get/:id", ClienController.GetClientByID)
module.exports= route;