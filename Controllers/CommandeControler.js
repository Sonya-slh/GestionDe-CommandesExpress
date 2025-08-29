const CommandeModel = require("../Models/CommandeModel")
const createCommande = async(req,res)=>{
    const Commande= new CommandeModel(req.body)
    await Commande.save(req.body,(error,item)=>{
        if(error){
            res.statiute(400).json({
                message:"failed",
                data:error
            })
        }else{
            res.status(200).json({
                message:"Success",
                data:item
            })
        }
    })
}
const listCommande= async(req,res)=>{
    try {
        const Commande = await CommandeModel.find()
        res.status(200).json({
            message:"success",
            data:error
        })
    } catch (error) {
        res.status(400).json({
            message:"Failed",
            data:error
        })
    }
}
const deleteCommande = async (req,res)=>{
    try {
        const Commande=await CommandeModel.findByIdAndDelete({_id:req.params.id})
        res.status(200).json({
            message:"Success",
            data:Commande
        });
    } catch (error) {
        res.status(400).json({
            message:"Failed",
            data:error
        });
    }
}
const updateCommande = async(req,res)=>{
    try {
        const Commande = await CommandeModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        if(!Commande){
            return res.status(400).json({
                message:"Commande not found",
            })
        }
        res.status(200).json( {
            message:"success",
            data:Commande
        })
    } catch (error) {
        res.status(400).json({
            message:"failed",
            data:error
        })
    }
}
const deleteAllCommande = async(req,res)=>{
    try {
        const Commande = await CommandeModel.deleteMany()
        res.status(200).json({
            message:"Succes",
            data:Commande
        })
    } catch (error) {
        res.status(400).json({
            message:"Failed",
            data:error
        })
    }
}
module.exports={createCommande,listCommande,deleteCommande,updateCommande,deleteAllCommande}