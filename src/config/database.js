const mongoose = require("mongoose")
//require('dotenv').config()

async function connectToDB() {
    try{
        console.log(process.env.testVar)
        console.log(process.env.MONGO_URI)
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to DB")
    }
    catch(err)
    {
        console.log("Error connecting "+err)
    }
    
}

module.exports = connectToDB()
