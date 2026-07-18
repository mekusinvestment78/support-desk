const asyncHandler = require('express-async-handler')
// register new user
// access is public
// /api/users

const registerUser = asyncHandler(async(req, res) => {
    const {name,email,password} = req.body;
    if(!name || !email || !password){
        res.status(400)
        throw new Error("please enter all fields");
        
    }
    res.send('user api is working')

})

// login user
// access is public
// /api/users/login


const loginUser = asyncHandler(async(req, res) => {
    console.log(req.body)
    res.send('user loggedin')

})

module.exports = {
    registerUser,
    loginUser
}