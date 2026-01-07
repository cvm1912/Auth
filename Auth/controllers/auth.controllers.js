// register controller
const Auth = require('../Model/auth.js')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


const registerUser = async (req,res) =>{
  try{
    let {username, email, password, role} = req.body 
    if(!username || !email || !password || !role){
        return res.status(400).json({
            success: false,
            message: "username, email, password and role are required"
        })
    }

    // check if user already exists
    const userExist = await Auth.findOne({$or:[{username},{email}]})
    if(userExist){
        return res.status(400).json({
            success: false,
            message: "User already exists"
        })
    }

    // hash password 
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const newUser = await Auth.create({
        username,
        email,
        password: hashedPassword,
        role: role || 'users'
    })

    return res.status(201).json({
        success: true,
        message: "User registered successfully",
        user: newUser
    })
  }catch(err)
  {
    console.log("Error in user registration", err);
    return res.status(500).json({
        success: false, 
        message:"Internal Server Error"
    })
  }
}

// login controller 
const loginUser = async (req,res) =>{
    try{
        let {username, password} = req.body
        if(!username || !password){
            return res.status(400).json({
                success: false,
                message: "username and password are required"
            })
        }   
       
        const user = await Auth.findOne({username})

        if(!user){
            return res.status(400).json({
                success: false,
                message: "User does not exist"
            })
        }   

        const isPasswordMatch = await bcrypt.compare(password, user.password)
        if(!isPasswordMatch){
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        const accessToken = jwt.sign({
            userId : user._id,
            username: user.username,
            role: user.role
        }, process.env.JWT_SECRET_KEY, {expiresIn: '15m'})


        return res.status(200).json({
            success: true,
            message: "User logged in successfully",
            user: user,
            token: accessToken
        })
    }catch(err)
    {
        console.log("Error in user login", err);
        return res.status(500).json({
            success: false,
            message:"Internal Server Error"
        })
    }

}


const changePassword = async(req,res)=>{
    try{
        const userId = req.userInfo.userId;
        if(!userId)
        {
            return res.status(400).json({
                success: false,
                message:"userId is required"
            })
        }

        const {oldPassword, newPassowrd} = req.body;
        if(!oldPassword || !newPassowrd)
        {
            return res.status(400).json({
                success: false,
                message:"oldPassword and newPassowrd are required"
            })
        }
        
        // check userExist or not 
        const existinguser = await Auth.findById(userId);
        if(!existinguser)
        {
            return res.status(400).json({
                success: false,
                message:"User does not exist"
            })
        }


        // compare password 
        const isPasswordMatch = await bcrypt.compare(oldPassword, existinguser.password);
        if(!isPasswordMatch)
        {
            return res.status(400).json({
                success: false,
                message:"Invalid credentials, password doesn't match"
            })
        }

        // hash the new password 
        const salt = await bcrypt.genSalt(10);
        const hashNewPassword = await bcrypt.hash(newPassowrd, salt);

        // update password 
        existinguser.password = hashNewPassword;
        const updatedUser = await existinguser.save();

        return res.status(200).json({
            success: true,
            message:"Password changed successfully",
            user: updatedUser
        });
    }catch(err)
    {
        console.log("Error in change password", err);
    }
}

module.exports = {registerUser, loginUser, changePassword}