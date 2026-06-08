const multer = require('multer');
const fs = require('fs');
const path = require('path');

const uploadAddress = path.join(__dirname, 'uploads')

if (!fs.existsSync(uploadAddress)) {
    fs.mkdirSync(uploadAddress);
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadAddress)
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix + '-' + file.originalname)
    }
});

// File filter for images and videos (posts) + single 'image' for profile pic updates
const fileFilter = (req, file, cb) => {
    if (file.fieldname === 'images' || file.fieldname === 'image') {
        // Allow common image types for posts (multiple) or profile (single)
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'), false);
        }
    } else if (file.fieldname === 'video') {
        // Allow only .mp4 and .mov videos
        const allowedVideoTypes = ['video/mp4', 'video/quicktime']; // mp4 and mov
        if (allowedVideoTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Only .mp4 and .mov video files are allowed!'), false);
        }
    } else {
        cb(new Error('Unexpected field'), false);
    }
};

const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB max per file (applies to both images and video)
    }
});

module.exports = upload;
