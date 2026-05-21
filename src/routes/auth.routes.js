const express=require("express")
const { model } = require("mongoose")
const authController=require("../controllers/auth.controller")

const authRouter = express.Router()


authRouter.post("/register",authController.registerUserController)

module.exports=authRouter