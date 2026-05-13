const mongoose = require('mongoose')
require('dotenv').config()

const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        // await mongoose.createConnection(process.env.MONGO_URL)
        console.log("DB CONNECTED");
        
        
    } catch (error) {
        console.error("DB NOT CONNECTED",error);
        
    }
    
}
module.exports= connectDB