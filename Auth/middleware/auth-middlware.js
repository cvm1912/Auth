const jwt = require('jsonwebtoken');
require('dotenv').config();

const authMiddleware = (req,res,next) =>{
    const authHeader =  req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]
    if(!token)
    {
        return res.status(401).json({
            success:false,
            message:"Access Denied. No token provided, please login to continue."
        })
    }

    try{
       const decodetoken = jwt.verify(token, process.env.JWT_SECRET_KEY)
       console.log(decodetoken)

       req.userInfo = decodetoken;
       next();
    }catch(err)
    {
        console.log("Error in token verification", err);
        return res.status(401).json({
            success: false,
            message:"Invalid or expired token"
        })          
    }
   
}


module.exports = authMiddleware