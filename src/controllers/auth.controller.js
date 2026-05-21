const userModel=require("../models/user.model")
const bycrypt=require("bcryptjs")
const token=require("jsonwebtoken")

/**
 * 
 * @name registerUserController 
 * @description register a new user, expects name, email and password
 * @access public 
 */


async function registerUserController(req,res) {
    const {username,email,password} = req.body

    if(!username || !email || !password)
    {
        return res.status(400).json(
            {
                message:"Please provide username,email and password"
            }
        )
    }

    const isUserAlreadyExists = await userModel.findOne(
        {
            $or: [{username},{email}]
        }
    )

    if(isUserAlreadyExists)
    {
        return res.status(400).json({
            message:"Same user name or email aleady exists" 
        })
    }

    const hash=await bycrypt.hash(password,10)

    const user = await userModel.create(
        {
            username,
            email,
            password:hash
        }
    )

    const token=jwt.sign(
        {
            id:user_id, username:user.username
        },
        process.env.JWT_SECRET,
        {expireIn:"1d"}
    )

    res.cookie=("token",token)

    res.status(201).json({
        message:"User registered successfully",
        user:{
            id:user_id,
            username:user.username,
            email:user.email
        }
    })
}


module.exports={
    registerUserController
}