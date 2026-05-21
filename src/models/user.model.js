const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    userName:{
        type:String,
        unique:[true,"User name already exists"],
        required:true,
    },
    email:{
        typr:String,
        unique:[true,"Email already exists"],
        required:true,
    },
    password:{
        type:String,
        required:true,
    }
})

const userModel=mongoose.model("users",userSchema)

module.exports=userModel