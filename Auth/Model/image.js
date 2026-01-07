const mongoose = require('mongoose');

const ImageSchema = new mongoose.Schema({
  URL :{
    type:String, 
    required:[true, "URL is required"], 
  },
  publicId:{
    type:String,
    required:[true, "Public ID is required"]
  }, 
  uploadedBy:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required:[true, "Uploaded By is required"]
  }
})

const Image = mongoose.model('Image', ImageSchema);
module.exports = Image;