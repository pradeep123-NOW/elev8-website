const AWS = require("aws-sdk");
require("dotenv").config();

const s3 = new AWS.S3({
  accessKeyId: process.env.ACCESS_KEY_ID,
  secretAccessKey: process.env.SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

exports.uploadImageToS3 = async (folderName, file) => {
  try {
    const fileName = `${Date.now()}_${file.originalname.replace(/\s+/g, "_")}`;
    
    let fileBuffer = file.buffer;

    const params = {
      Bucket: process.env.S3_BUCKET,
      Key: `${folderName}/portal_images/${fileName}`,
      Body: fileBuffer,
      ContentType: file.mimetype,
      ACL: "public-read",
    };
       
    // Wait for upload completion
    return new Promise((resolve, Reject) => {
      s3.upload(params, (err, data) => {
        if (err) {
          console.error('S3 Upload Error:', err);
          Reject(err);
        } else {
          resolve(`${folderName}/portal_images/${fileName}`);
        }
      });
    });
  } catch (error) {
    console.error("S3 Upload Error:", error);
    throw new Error("File upload failed.");
  }
};
