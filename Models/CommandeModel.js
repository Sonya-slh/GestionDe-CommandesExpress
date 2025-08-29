const mongoose=require("mongoose")
const CommandeSchema= mongoose.Schema({
    Num:{
        type:Number
    }
})
module.exports=mongoose.model('Commande',CommandeSchema)