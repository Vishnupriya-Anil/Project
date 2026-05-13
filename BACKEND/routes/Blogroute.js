const express=require('express')

const Router=express.Router()

const Blogcontroller=require('../controllers/Blogcontroller')
const Authmiddleware=require('../middleware/middleware')

// Router.post('/blog',Blogcontroller.createBlog)
Router.get('/allposts',Blogcontroller.getpost)
Router.put('/updatepost/:id',Blogcontroller.updatepost)
Router.delete('/deletepost/:id',Blogcontroller.Deletepost)
Router.post('/createblog',Authmiddleware,Blogcontroller.createBlog)

module.exports=Router