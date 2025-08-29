const mongoose = require("mongoose")
const ClientShcema= mongoose.Schema({
    Nom:{
        type:String
    },
    Prenom:{
        type:String
    },
    email:{
        type:String
    },
    MotDePasse:{
        type:String
    },
    Adresse:{
        type:String
    },
    Tel:{
        type: Number
    },
    codeVerification:{
        type:String
    },
    verify:{
        type:Boolean,
        default:true
    }
})
module.exports=mongoose.model('Client', ClientShcema)