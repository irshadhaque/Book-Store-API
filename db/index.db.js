const mongoose = require('mongoose');

async function connectDB(){
    try{
        const connectionInstance = await mongoose.connect(process.env.MONGODB_URI);
        if(connectionInstance){
            console.log("MongoDB Connected Successfully, Host : ", connectionInstance.connection.host);
        }
    }catch(error){
        console.error("MongoDB Connection Failed!", error);
        process.exit(1);
    }
}

module.exports = connectDB;