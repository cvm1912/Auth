const multer = require('multer');
const path = require('path')

const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null, 'uploads/')
    },
    filename: function(req,file,cb){
        cb(null, Date.now() + '-' + file.originalname)
    }
})


//  file filter function 

const checkfilefilter = (req,file,Cb)=>{
    if(file.mimetype === 'image/jpeg' || file.mimetype === 'image/png'){
        Cb(null, true)
    }else{
        Cb(new Error('Invalid file type'), false)
    }
}
const checkLimit = (req, file, cb) => {
    if (req.files && req.files.length >= 1) {
      cb(new Error('Maximum 1 images allowed'));
    } else {
      cb(null, true);
    }
  };


const checkSize = (req, file, cb) => {
    if (file.size > 1024 * 1024) {
      cb(new Error('File size exceeds the limit of 1MB'));
    } else {
      cb(null, true);
    }
  };




module.exports = multer({
   storage: storage,
    fileFilter: checkfilefilter, 
    limit: checkLimit,
    size: checkSize,    
})