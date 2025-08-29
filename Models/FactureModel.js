const mongoose = require('mongoose')
const FactureSchema = mongoose.Schema({
    Prix:{
        type:String
    },
    Date:{
        type:String
    }
})
module.exports=mongoose.model("Facture",FactureSchema)