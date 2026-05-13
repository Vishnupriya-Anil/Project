const express = require('express')
const app = express()

const connectDB = require('./config/db')
connectDB();
const cors = require('cors')
const blogRoute = require('./routes/Blogroute')
const userroute=require('./routes/userroute')
app.use(cors())
app.use(express.json())
app.use('/blog',blogRoute);
app.use('/user',userroute);


app.listen(3000,()=>{
    console.log("server running");
    
})