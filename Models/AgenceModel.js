const mongoose = require("mongoose")
const AgenceSchema = mongoose.Schema({
    Nome:{
        type:String
    },
    Adresse:{
        type:String
    },
    Tel:{
        type:Number
    },
    email:{
        type:String
    }
})
module.exports= mongoose.model('Agence',AgenceSchema)