const mongoose = require("mongoose")
const ProduitSchema= mongoose.Schema({
    Designation:{
        type:String
    },
    QteStock:{
        type:Number
    },
    Ref: {
        type:Number
    },
    Prix:{
        type:String
    }
})
module.exports=mongoose.model('Produit',ProduitSchema)