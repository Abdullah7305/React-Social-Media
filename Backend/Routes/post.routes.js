const express = require('express');
const Router = express.Router();
const protect = require('../Middlewares/jwt.middleware')
const upload = require('../Services/multer.services');
const { postsByUserId, sendAllPosts, createPost, editPost, deletePost } = require('../Controllers/Post.controller');
const { createComment, loadComments } = require('../Controllers/Comments.controller')
const { savePostLike, sendPostLikes } = require("../Controllers/Like.controller")
Router
    .route('/user/comment/:userId')
    .post(protect, createComment)

Router
    .route('/comments/:postId')
    .get(protect, loadComments)


Router
    .route('/likes')
    .post(protect, savePostLike)
    .get(protect, sendPostLikes)

Router
    .route('/allposts')
    .get(protect,sendAllPosts)

Router
    .route('/:userId')
    .post(protect, upload.fields([
        { name: 'images', maxCount: 5 },
        { name: 'video', maxCount: 1 }
    ]), createPost)
    .get(protect,postsByUserId)

Router
    .route('/delete')
    .delete(protect,deletePost)

Router
    .route('/edit/:postId')
    .put(protect, upload.fields([
        { name: 'images', maxCount: 5 },
        { name: 'video', maxCount: 1 }
    ]), editPost)



module.exports = Router;
