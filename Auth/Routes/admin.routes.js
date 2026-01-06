const express = require('express')
const router = express.Router();
const authMiddleware =require('../middleware/auth-middlware.js')
const adminMiddleware = require('../middleware/admin-middleware.js');


router.get('/admin-page',authMiddleware, adminMiddleware, (req,res)=>{
    return res.json({
        message: "Welcome to the Admin page"
    })
})
module.exports =  router