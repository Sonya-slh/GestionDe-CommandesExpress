const {error}=require("console");
const Client = require("../Models/ClientModel")
const bcrypt=require("bcrypt");
require('dotenv').config();
const jwt = require("jsonwebtoken")
const nodemailer=require("nodemailer");
// Looking to send emails in production? Check out our Email API/SMTP product!
var transport = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: {
      user: "a7b3e0f5260364",
      pass: "d5d7b3c341821e"
    }
  });
  let refreshtokens=[];
  const {join}= require("path")
  const generateAccesstoken=(Client)=>{
    return jwt.sign({id:Client.id}, process.env.accessKey,{expiresIn:"15m"});

  };
  const generateRefreshtoken=(Client)=>{
    return jwt.sign({id:Client.id}, process.env.refreshKey,{expiresIn:"20m"});
  }
  const ClientModel = require("../Models/ClientModel")
  const LoginClient = async (req,res)=>{
    try {
        const Client = await ClientModel.findOne({email:req.body.email});
        if(!Client){
            return res.status(400).json({
                message:"Client not found",
                data: null
            })
        }
        const isPasswordValid = await bcrypt.compare(
            req.body.MotDePasse,
            Client.MotDePasse
        );
        if(!isPasswordValid){
            return res.status(400).json({
                message:"Invalid Password",
                data:null
            })
        }else {
            const accessToken = generateAccesstoken(Client);
            const refreshToken = generateRefreshtoken(Client);
            console.log("1",refreshtokens);
            refreshtokens.push(refreshToken);
            console.log("2",refreshtokens);
            res.status(200).json({
                message:"Success",
                data:Client,
                accessToken:accessToken,
                refreshToken:refreshToken,
            })
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message:"Internal Server Error",
            data: null
        })
    }
  }
  const verifyed = async (req,res)=>{
    try {
        const email = await Client.findOne({
            codeVerification:req.params.codeVerification,
        });
        console.log("result:",req.params.codeVerification);
        (email.codeVerification = undefined),(email.verify=true), email.save();
        return res.sendFile(join(__dirname +"Success"))
    
    } catch (error) {
        return res.sendFile(join(__dirname +"failed"))
    }
  }
const forgetPass = async(req,res)=>{
    try {
        const email = req.body.email;
        const one = await Client.findOne({email});
        if(!one){
            res.status(400).json({
                message:"Client not found",
            })
        }
        const token = jwt.sign({_id: one._id},process.env.accessKey,{expiresIn:"2h"})
        await Client.findOneUpdate({email: email},{resetpass:token});
        transport.sendMail(
            {
              from: "admin@gmail.com",
              to: one.email,
              subject: "Forgot Passsword" + one.name,
              text: "mail de confirmation",
              html: `<!DOCTYPE html>
                  <html lang="en">
                  
                  <body>
                      <h1>Forget Password</h1>
                      <a href="http://localhost:3000/User/resetpassword/${token}">click here to reset your password</a>
                  </body>
                  </html>`,
            },
            (err, info)=>{
                if(err){
                    console.log("error",err);
                }else{
                    console.log("email sent:", info)
                }
            }
        );
        res.status(201).json({
            success:true,
            message:"Check your email",
            data:one,
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "error" + error,
          });
    }
}
const resetPass = async(req,res)=>{
    try {
        const token = jwt.verify(req.params.token, process.env.accessKey, async(error)=>{
            if(error){
                return res.status(400).json({
                    message:"error",
                });
            }
            const findClient = await Client.findOne({resetPass:req.params.token});
            const salt = await bcrypt.genSalt(10);
            const newpass = await bcrypt.hash(req.body.MotDePasse,salt);
            findClient.resetPass = undefined;
            findClient.MotDePasse= newpass;
            findClient.save();
            res.status(200).json({message:"password updated"})
        })
    } catch (error) {
        return res.status(400).json({
            message:"error"
        })
    }
}
const profil = async (req, res) => {
  try {
const client = await Client.findById(req.user.id);
    if (!client) {
      return res.status(404).json({
        message: "Client non trouvé",
      });
    }

    res.status(200).json({
      message: "Succès",
      data: client,
    });

  } catch (error) {
    res.status(500).json({
      message: "Erreur serveur",
      error: error.message,
    });
  }
};

module.exports={LoginClient, verifyed,forgetPass,resetPass,profil}