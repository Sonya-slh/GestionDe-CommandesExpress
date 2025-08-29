const ClientModel=require("../Models/ClientModel")
const nodemailer= require("nodemailer")
const {randomBytes}= require("crypto")
const code = randomBytes(6).toString("hex")
// Looking to send emails in production? Check out our Email API/SMTP product!
var transport = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: {
      user: "edc52ba97adbcb",
      pass: "d9219c2cd01b38"
    }
  });
const bcrypt = require("bcrypt");
const createClient = async (req,res)=>{
    const salt = await bcrypt.genSalt(10);
  const hashpassword = await bcrypt.hash(req.body.MotDePasse, salt);
    const Client = new ClientModel({
        ...req.body,
        MotDePasse: hashpassword,
        codeVerification:code
    })
    await Client.save(req.body,(error,item)=>{
        if(error){
            res.status(400).json({
                message:"failed ",
                data:error
            })
        }else{
            transport.sendMail({
               
        from: '"Maddison Foo Koch 👻" <e_commerce@gmail.com>',
        to: item.email,
        subject: "Hello ✔", // Subject line
        text: "Hello world?", // plain text body
        html: `<!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta http-equiv="X-UA-Compatible" content="IE=edge">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Document</title>
                </head>
                <body>
                    <h1>verify account</h1>
                    <a href="http://localhost:3000/User/verify/${item.codeVerification}">click here </a>
                </body>
                </html>`,
              });
              console.log("Mail envoyé avec succès");

            res.status(200).json({
                message:"Success",
                data:item
            })
        }
    })
}
const GetClientByID = async (req, res) => {
    try {
        const Client = await ClientModel.findById({ _id: req.params.id })
        res.status(200).json({
            message: "Success",
            data: Category
        });
        
    } catch (error) {
        res.status(400).json({
            message: "Failed",
            data: error
        }
        )
    }
}
module.exports={createClient,GetClientByID}