const express = require('express')
const router = express.Router();


router.get('/hues-stay',(req,res)=>{
    return res.json({
        message: "Welcome to the home page"
    })
})


module.exports =  router