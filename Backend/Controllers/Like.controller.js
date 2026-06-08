const Likes = require('../Models/Like.model');
const Post = require('../Models/Post.model');
const socketManager = require('../socket');
const onlineUsers = require('../onlineUsers');
const User = require('../Models/User.model');
const Notification = require('../Models/Notification.model');
const mongoose = require('mongoose');

const savePostLike = async (req, res) => {
    try {
        const { postId, userId } = req.body;
        const io = socketManager.getIO();

        const likeExist = await Likes.findOne({ postId: postId });

        if (likeExist == null) {
            const postUser = await Post.findOne({ _id: new mongoose.Types.ObjectId(postId) }).populate('userId', 'username');
            const postLikedBy = await User.findOne({ _id: new mongoose.Types.ObjectId(userId) }, { _id: 0, username: 1 });

            const postLike = await Likes.create({
                postId: postId,
                likesCounts: [userId]
            });

            // Notification logic
            const isOwner = postUser.userId._id.toString() === userId.toString();
            if (!isOwner) {
                await Notification.create({ sender: userId, receiver: postUser.userId._id, notifyType: 'Like' });
                const targetSocket = onlineUsers[postUser.userId._id];
                if (targetSocket) {
                    io.to(targetSocket).emit('like-post', { username: postLikedBy.username });
                }
            }

            // Live broadcast to everyone
            io.emit('post-liked', {
                postId: postId,
                likesCount: postLike.likesCounts.length,
                username: postLikedBy.username
            });

            return res.status(201).json({ message: 'Success' });
        }

        let userLikeExist = likeExist.likesCounts.includes(userId);
        const postUser = await Post.findOne({ _id: new mongoose.Types.ObjectId(postId) }).populate('userId', 'username');
        const postLikedBy = await User.findOne({ _id: new mongoose.Types.ObjectId(userId) }, { _id: 0, username: 1 });

        if (userLikeExist) {
            // Unlike logic
            likeExist.likesCounts = likeExist.likesCounts.filter(likeId => likeId != userId);
            await likeExist.save();

            // Broadcast the reduction
            io.emit('post-liked', {
                postId: postId,
                likesCount: likeExist.likesCounts.length,
                username: postLikedBy.username
            });

            return res.status(200).json({ message: 'User Dislike the Post' });
        } else {
            // Subsequent like logic
            likeExist.likesCounts.push(userId);
            await likeExist.save();

            // Notification logic
            const isOwner = postUser.userId._id.toString() === userId.toString();
            if (!isOwner) {
                await Notification.create({ sender: userId, receiver: postUser.userId._id, notifyType: 'Like' });
                const targetSocket = onlineUsers[postUser.userId._id];
                if (targetSocket) {
                    io.to(targetSocket).emit('like-post', { username: postLikedBy.username });
                }
            }

            // Broadcast the addition
            io.emit('post-liked', {
                postId: postId,
                likesCount: likeExist.likesCounts.length,
                username: postLikedBy.username
            });

            return res.status(200).json({ message: 'User like the Post ' });
        }

    } catch (error) {
        console.log("Error in liking the post is ", error.message);
        return res.status(500).json({ message: 'Failed', error: error.message });
    }
};

const sendPostLikes = async (req, res) => {
    try {
        const { userid } = req.query;
        const likes = await Likes.find({ userId: userid });

        if (likes.length > 0) {
            return res.status(200).json({ message: 'Success', likes: likes });
        }
        return res.status(200).json({ message: 'Failed No likes' });

    } catch (error) {
        console.log("Error in sending likes is ", error.message);
        return res.status(500).json({ message: 'Failed', error: error.message });
    }
};

module.exports = { savePostLike, sendPostLikes };