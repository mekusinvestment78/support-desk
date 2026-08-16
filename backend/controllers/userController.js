const asyncHandler = require('express-async-handler')
const jwt = require('jsonwebtoken')
const User = require('../model/userModel')
const bcrypt = require('bcryptjs')

// register new user
// access is public
// /api/users

const registerUser = asyncHandler(async(req, res) => {
    const {name,email,password} = req.body;
    if(!name || !email || !password){
        res.status(400)
        throw new Error("please enter all fields");
        
    }
    // check if user alredy exist
    const userExist = await User.findOne({email})
    if(userExist){
        res.status(400)
        throw new Error("user already exist");
        
    }

    //hash password
    const salt = await bcrypt.genSalt(12)
    const hashedPassword = await bcrypt.hash(password, salt)

     //creating user
     const user = await User.create({
        name,
        email,
        password: hashedPassword
     })

     if(user){
        res.status(201).json({
            _id:user._id,
            name:user.name,
            email:user.email,
            token: generateToken(user._id),
            message: 'user registered successfully'
        })
     }else{
        res.status(400)
        throw new Error("invalid user data");
        
     }
})

// login user
// access is public
// /api/users/login


const loginUser = asyncHandler(async(req, res) => {
  const {email, password} = req.body
  const user = await User.findOne({email})
  //find user and compare password
  if(user && (await bcrypt.compare(password, user.password))){
    res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id)
    })
  }else{
    res.status(401)
    throw new Error("invalid credential");
    
  }

  
})

const generateToken = (id) =>{
     return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: '30d'})
}
     
   const getMe = asyncHandler(async(req, res)=>{
    const user = {
        _id: req.user._id,
        email: req.user.email,
        name: req.user.name
    }
           res.status(200).json(user)
   })

module.exports = {
    registerUser,
    loginUser,
    getMe
}