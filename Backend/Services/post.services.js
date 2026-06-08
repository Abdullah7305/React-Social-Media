const Post = require('../Models/Post.model')
const path = require('path');
const fs = require('fs/promises');

exports.createFilePath = (filePath) => {
    if (filePath == '' || filePath == undefined) {
        console.log("File Path is Undefined");
        return;
    }
    filePath = filePath.split('uploads');
    filePath = filePath.pop();
    filePath = filePath.replace(/^[/\\]/, "/");
    return filePath

}

// Helper to process multiple files into relative paths
exports.processFiles = (files) => {
    if (!files || files.length === 0) return [];
    return files.map(file => exports.createFilePath(file.path)).filter(Boolean);
};

exports.createPostService = async ({ userId, title, description, images = [], videoUrl = null }) => {
    const post = await Post.create({
        userId: userId,
        title: title,
        description: description,
        images: images,
        videoUrl: videoUrl
    })
    return post;
}

exports.updatePost = async (updatedPost, title, description, newImages = [], newVideo = null) => {
    // Delete old images
    if (updatedPost.images && updatedPost.images.length > 0) {
        updatedPost.images.forEach(img => {
            const filename = path.basename(img);
            const filePathToDelete = path.join(__dirname, '..', 'Services', 'uploads', filename);
            fs.unlink(filePathToDelete, (err) => {
                if (err) console.log("Error while deleting old image ", err)
            });
        });
    }

    // Delete old video if exists
    if (updatedPost.videoUrl) {
        const filename = path.basename(updatedPost.videoUrl);
        const filePathToDelete = path.join(__dirname, '..', 'Services', 'uploads', filename);
        fs.unlink(filePathToDelete, (err) => {
            if (err) console.log("Error while deleting old video ", err)
        });
    }

    updatedPost.title = title;
    updatedPost.description = description;
    updatedPost.images = newImages;
    updatedPost.videoUrl = newVideo;

}

exports.deletePostFunc = async (deletedPost) => {
    // Delete images
    if (deletedPost.images && deletedPost.images.length > 0) {
        deletedPost.images.forEach(img => {
            const filename = path.basename(img);
            const filePath = path.join(__dirname, '..', 'Services', 'uploads', filename);
            fs.unlink(filePath, (err) => {
                if (err) console.log("Error while deleting image ", err)
            });
        });
    }

    // Delete video
    if (deletedPost.videoUrl) {
        const filename = path.basename(deletedPost.videoUrl);
        const filePath = path.join(__dirname, '..', 'Services', 'uploads', filename);
        fs.unlink(filePath, (err) => {
            if (err) console.log("Error while deleting video ", err)
        });
    }
}
