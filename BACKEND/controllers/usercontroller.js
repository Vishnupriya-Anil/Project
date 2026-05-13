const User=require('../models/usermodel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const registeruser=async(req,res)=>{
    const{name,email,password}=req.body
    try{
        const user=await User.findOne({email})
        if(user){
            return res.status(400).json({msg:"user already exists"})
        }
        const hashedpassword=await bcrypt.hash(password,10)
        const userdata=await new User({
            name,
            email,
            password:hashedpassword
        })
        await userdata.save()
        res.status(201).json({msg:"user created sucessfully",data:userdata})
    }catch(error){
        res.status(500).json({msg:"server error"})
    }
}


// login

const login=async(req,res)=>{
    const{email,password}=req.body
    try{
        const user=await User.findOne({email})
        if(!user){
            return res.status(404).json({msg:"user not registred,please register"})
        }
        const matchpassword=await bcrypt.compare(password,user.password)
       
        if(!matchpassword){
            return res.status(404).json({msg:"invalid credentials"})
        }
        const token=jwt.sign({id:user._id,name:user.name},process.env.SECRET_KEY,{expiresIn:'1hr'})
        res.status(200).json({msg:"logged in sucessfully",token:token})
    }catch(error){
        return res.status(500).json({msg:"server error"})
    }
}



module.exports={registeruser,login}