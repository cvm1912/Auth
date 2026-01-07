const cloudinary = require('../cconfig/cloudinary.js');

const uploadToCloudinary = async(filePath)=>{
    try{
        const result = await cloudinary.uploader.upload(filePath)
        return {
            url : result.secure_url,
            publicId : result.public_id
        };
    }catch(err){
        console.error("Cloudinary upload error:", err);
        throw new Error("Failed to upload to Cloudinary");
    }
}

module.exports = uploadToCloudinary