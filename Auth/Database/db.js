const mongoose = require('mongoose')

const connectToDB = async() => {
     try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Database connected successfully");

     }catch(err)
     {
        console.log("Error in Database connection", err);
        process.exit(1)
     }
}

module.exports = connectToDB