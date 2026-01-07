const {registerUser, loginUser, changePassword} = require('../controllers/auth.controllers.js')
const authMiddleware = require('../middleware/auth-middlware.js')
const express = require('express')
const router = express.Router()


router.post('/register',registerUser)
router.post('/login',loginUser)
router.post('/change-password', authMiddleware, changePassword);


module.exports = router