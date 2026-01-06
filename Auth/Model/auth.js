const mongoose = require('mongoose');

const authSchema = new mongoose.Schema({
    username:{
        type: String,
        required: [true, "Username is required"],
        unique: [true, "Username already exists"]
    },
    email:{
        type: String,
        required: [true, "Email is required"],
        unique: [true,"Email already exists"],
        lowercase: [true, "Email must be lowercase"],   
        trim: true,
    }, 
    password:{
        type: String,
        required: [true, "Password is required"],
    }, 
    role :{
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }
})

const Auth = mongoose.model('Auth', authSchema);
exports = module.exports = Auth;