const FactureModel = require("../Models/FactureModel")
const createFacture= async (req,res)=>{
    const Facture = new FactureModel(req.body)
    await Facture.save(req.body,(error,item)=>{
        if(error){
            res.status(400).json({
                message:"failed to create facture",
                data:"error"
            })
        }
        else{
            res.status(200).json({
                message:"success",
                data:item
            })
        }
    })
}
const listFacture = async (req,res)=>{
    try {
        const Facture = await FactureModel.find()
        res.status(200).json({
            messageage:"Succes",
            data:Facture
        })
    } catch (error) {
        res.status(400).json({
            message:"Failed",
            data:error
        })
    }
}
const deleteFacture = async (req,res)=>{
    try {
        const Facture = await FactureModel.findByIdAndDelete({_id:req.params.id})
        res.status(200).json({
            message:"Success",
            data:Facture
        })
    } catch (error) {
        res.status(400).json({
            message:"Failed",
            data:error
        })
    }
}
const updateFcature = async (req,res)=>{
    try {
        const Facture = await FactureModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        )
        if(!Facture){
            return res.status(400).json({
                message:"Facture not found",
            })
        }
        res.status(200).jsob({
            message:"Success",
            data: Facture
        })
    } catch (error) {
        res.status(400).json({
            message:"failed",
            data:error
        })
    }
}
const deleteAllFcature = async (req,res)=>{
    try {
        const Facture = await FactureModel.deleteMany()
    res.status(200).json({
        message:"Success",
        data:Facture
    })
    } catch (error) {
        res.status(400).json({
            message:"Failed",
            data:error
        })
    }
}
module.exports={createFacture,listFacture,updateFcature,deleteAllFcature,deleteFacture}