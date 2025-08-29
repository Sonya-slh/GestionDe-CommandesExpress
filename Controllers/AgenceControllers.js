const AgenceModel=require("../Models/AgenceModel")
const createAgence = async (req,res)=>{
    const Agence = new AgenceModel(req.body)
    await Agence.save(req.body,(error,item)=>{
        if(error){
            res.status(400).json({
                message:"Failed to create Agence",
                data:error
            })
        }else{
            res.status(200).json({
                message:"success",
                data:item
            })
        }
    }
)
}
const listAgence = (async (req,res)=>{
    try {
        const Agence = await AgenceModel.find()
        res.status(200).json({
            message:"Success",
            data: Agence
        })
    } catch (error) {
        res.status(400).json({
            message:"Failed to get list",
            data:error
        })
    }
})
const deletAgence = async (req,res)=>{
    try {
        const Agence = await AgenceModel.findByIdAndDelete({_id:req.params.id})
        res.status(200).json({
            message:"Success",
            data:Agence
        })
    } catch (error) {
        res.status(400).json({
            message:"Failed to delete ",
            data: error
        })
        
    }
}
const updateAgence = async (req,res)=>{
    try {
        const Agence= await AgenceModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        if(!Agence){
            return res.status(400).json({
                message:"Agence not found",
                
            })
        }
        res.status(200).json({
            message:"Success",
            data:Agence
        })

    } catch (error) {
        res.status(400).json({
            message:"Failed",
            data:error
        })
    }
}
module.exports={ createAgence, listAgence, deletAgence, updateAgence}