const image = require('../Model/image.js')
const uploadToCloudinary = require('../helpers/cloudinary.helpers.js');

const uploadImage = async(req,res)=>{
    try{
        // check if file is missing in req object 
        if(!req.file)
        {
            return res.status(400).json({
                success:false,
                message:"Image is missing"
            })
        }

        // upload to cloudinary 

        const {url,publicId} = await uploadToCloudinary(req.file.path)
        // store imageurl and publicid and userid to database
        const newimage = await image.create({
            URL: url,
            publicId: publicId,
            uploadedBy: req.userInfo.userId
        });


        return res.status(201).json({
            success:true,
            message:"Image uploaded successfully",
            image:newimage
        })

    }catch(err)
    {
       console.error("Error uploading image:", err);
       return res.status(500).json({
            message:"Error uploading image",
            error: err.message
        })
    }
}

module.exports = uploadImage