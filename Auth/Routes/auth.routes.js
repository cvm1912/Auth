const {registerUser, loginUser} = require('../controllers/auth.controllers.js')
const authMiddleware = require('../middleware/auth-middlware.js')
const express = require('express')
const router = express.Router()


router.post('/register',registerUser)
router.post('/login',loginUser)

module.exports = router