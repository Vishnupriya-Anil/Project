const Blog=require('../models/blogmodel')

const createBlog=async(req,res)=>{
    const{title,description}=req.body
    try{
        const newdata=await new Blog({
            title,
            description,
            author:req.user.name
        })
        await newdata.save()
        res.status(200).json({msg:"created sucess",data:newdata})
    }catch(error){
        res.status(500).json({msg:"server error"})
    }
}


const getpost=async(req,res)=>{
    try{
        const posts=await Blog.find().sort({createdAt:-1})
        res.status(200).json({msg:"all post" ,data:posts})
    }
    catch(error){
        res.status(500).json({msg:"server error"})
    }

}
const updatepost=async(req,res)=>{
    try{
        const {id}=req.params
        const updatepost=await Blog.findByIdAndUpdate(id,req.body,{new:true})
        if(!updatepost){
            res.json({msg:"post not found"})
        
        }
        res.status(200).json({msg:"post update sucessfully",updatedata:updatepost})
    }
        catch(error){
            res.status(500).json({msg:"server error"})
        }
    }
    const Deletepost=async(req,res)=>{
        try{
            const{id}=req.params
const deletepost=await Blog.findByIdAndDelete(id)
if(!deletepost){
    res.status(404).json({msg:"server error"})
}
res.status(200).json({msg:"deleted sucessfully"})
        }
        catch(error){
            res.status(500).json({msg:"server error"})
        }
    }
    

module.exports={createBlog,getpost,updatepost,Deletepost}