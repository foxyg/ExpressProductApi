const cloudinary = require('../config/cloudinary')

const uploadToCloudinary = async (filepath) => {
    try{
        console.log("CLoudinary filepath: ", filepath);
        
        const result = await cloudinary.uploader.upload(filepath);

        return {
            ImageUrl: result.secure_url,
            publicId: result.public_id
        };

    }
    catch(error){
        console.error('Error while uploading to cloudinary', error);
        throw new Error('Error while uploading to cloudinary')
        
    }
}

module.exports = {uploadToCloudinary};