This file is a merged representation of the entire codebase, combined into a single document by Repomix.

<file_summary>
This section contains a summary of this file.

<purpose>
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.
</purpose>

<file_format>
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  - File path as an attribute
  - Full contents of the file
</file_format>

<usage_guidelines>
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.
</usage_guidelines>

<notes>
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)
</notes>

</file_summary>

<directory_structure>
Backend/.env
Backend/app.js
Backend/Controllers/Auth.controller.js
Backend/Controllers/Comments.controller.js
Backend/Controllers/Follow.controller.js
Backend/Controllers/Like.controller.js
Backend/Controllers/Message.controller.js
Backend/Controllers/Notification.controller.js
Backend/Controllers/Post.controller.js
Backend/Controllers/Profile.controller.js
Backend/Controllers/Settings.controller.js
Backend/Controllers/Suggestions.controller.js
Backend/Middlewares/jwt.middleware.js
Backend/Models/Comment.model.js
Backend/Models/Follow.model.js
Backend/Models/FollowRequest.model.js
Backend/Models/Like.model.js
Backend/Models/Message.model.js
Backend/Models/Notification.model.js
Backend/Models/Post.model.js
Backend/Models/User.model.js
Backend/onlineUsers.js
Backend/package.json
Backend/Routes/auth.routes.js
Backend/Routes/follow.routes.js
Backend/Routes/message.routes.js
Backend/Routes/notification.routes.js
Backend/Routes/post.routes.js
Backend/Routes/profile.routes.js
Backend/server.js
Backend/Services/auth.services.js
Backend/Services/bcrypt.services.js
Backend/Services/jwt.services.js
Backend/Services/multer.services.js
Backend/Services/post.services.js
Backend/Services/settings.services.js
Backend/Services/suggestions.services.js
Backend/Services/uploads/image-1775823479527-325932851jazmin-manchester-fsNM8TZsaIw-unsplash.jpg
Backend/Services/uploads/image-1775823498038-958484277zmbi.jpg
Backend/Services/uploads/image-1775823769014-135988178download.png
Backend/Services/uploads/image-1775823813756-828435780christopher-osten-RuEPcawCZB4-unsplash.jpg
Backend/Services/uploads/image-1775825433492-693445557download.png
Backend/Services/uploads/image-1775825542983-583969667zombi.jpg
Backend/Services/uploads/image-1775825779016-596595852jazmin-manchester-fsNM8TZsaIw-unsplash.jpg
Backend/Services/uploads/image-1775825796758-174013749liao-je-wei-vnIPqD5ZCHE-unsplash.jpg
Backend/Services/uploads/image-1775845371590-386520319download.png
Backend/Services/uploads/image-1775845393936-566547794jean-philippe-delberghe-9XAnXWHu9_4-unsplash.jpg
Backend/Services/uploads/image-1777325088128-894446792pexels-eric-weber-2540896-4142754.jpg
Backend/Services/uploads/image-1777325118511-675689760pexels-eric-weber-2540896-4142754.jpg
Backend/Services/uploads/image-1777435860423-532326591jean-philippe-delberghe-9XAnXWHu9_4-unsplash.jpg
Backend/Services/uploads/image-1777438367543-617187634adrien-vajas-Apa13LFPClU-unsplash.jpg
Backend/Services/uploads/image-1777547865727-451727033zakaria-ahada-VGR_ReUCqNw-unsplash.jpg
Backend/Services/uploads/image-1780943207718-235089830christopher-osten-RuEPcawCZB4-unsplash.jpg
Backend/socket.js
example.exe
Frontend/app/.gitignore
Frontend/app/eslint.config.js
Frontend/app/index.html
Frontend/app/package.json
Frontend/app/README.md
Frontend/app/src/App.css
Frontend/app/src/App.jsx
Frontend/app/src/assets/balloon.png
Frontend/app/src/assets/user.png
Frontend/app/src/Components/AccountStatus.jsx
Frontend/app/src/Components/ChatArea.jsx
Frontend/app/src/Components/ChatUserList.jsx
Frontend/app/src/Components/CommentArea.jsx
Frontend/app/src/Components/CommentButton.jsx
Frontend/app/src/Components/CommentInput.jsx
Frontend/app/src/Components/CommentList.jsx
Frontend/app/src/Components/CreateAccountForm.jsx
Frontend/app/src/Components/EditProfileForm.jsx
Frontend/app/src/Components/Like.jsx
Frontend/app/src/Components/LoginForm.jsx
Frontend/app/src/Components/Navbar.jsx
Frontend/app/src/Components/Notification.jsx
Frontend/app/src/Components/Post.jsx
Frontend/app/src/Components/PostForm.jsx
Frontend/app/src/Components/PostMenu.jsx
Frontend/app/src/Components/ProfileInfo.jsx
Frontend/app/src/Components/ProfilePost.jsx
Frontend/app/src/Components/Suggestion.jsx
Frontend/app/src/context/auth.context.jsx
Frontend/app/src/index.css
Frontend/app/src/Layouts/RootLayout.jsx
Frontend/app/src/main.jsx
Frontend/app/src/Pages/Home.jsx
Frontend/app/src/Pages/Login.jsx
Frontend/app/src/Pages/Messages.jsx
Frontend/app/src/Pages/Profile.jsx
Frontend/app/src/Pages/Setting.jsx
Frontend/app/src/Pages/Signup.jsx
Frontend/app/src/Routes/app.routes.jsx
Frontend/app/src/Routes/ProtectedRoute.jsx
Frontend/app/src/Services/auth.services.js
Frontend/app/src/Services/Follow.services.js
Frontend/app/src/Services/message.services.js
Frontend/app/src/Services/notification.services.js
Frontend/app/src/Services/post.services.js
Frontend/app/src/Services/setting.services.js
Frontend/app/src/Services/suggestions.services.js
Frontend/app/src/socket.js
Frontend/app/src/utils/auth.js
Frontend/app/vite.config.js
package.json
</directory_structure>

<files>
This section contains the contents of the repository's files.

<file path="Backend/.env">
JWT_SECRET=864985275423094954
JWT_EXPIRY='1h'
</file>

<file path="Backend/app.js">
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
const authRoutes = require('./Routes/auth.routes.js');
const profileRoute = require('./Routes/profile.routes.js')
const postRoutes = require('./Routes/post.routes.js');
const followRoutes = require('./Routes/follow.routes.js');
const notificationRoutes = require('./Routes/notification.routes.js');
const messageRoutes = require('./Routes/message.routes.js');
const morgan = require('morgan');


mongoose.connect('mongodb://localhost:27017/InstagramClone')
    .then(() => {
        console.log('MongoDb Connected')
    })
    .catch(() => {
        console.log("Error while connecting DB")
    })



const app = express();
app.use(morgan("dev"))
app.use(express.json());
app.use(
    '/uploads',
    express.static(path.join(__dirname, 'Services', 'uploads'))
);
app.use(cors());


app.use('/auth', authRoutes);
app.use('/user', profileRoute);
app.use('/post', postRoutes);
app.use('/request', followRoutes);
app.use('/notification', notificationRoutes);
app.use('/message', messageRoutes);

app.use((err, req, res, next) => {
    console.log(err);
})

module.exports = app;
</file>

<file path="Backend/Controllers/Auth.controller.js">
const User = require('../Models/User.model');
const bcrypt = require('bcrypt');
const { generateToken } = require('../Services/jwt.services')
const { checkRequestBody, findUser, saveUser } = require('../Services/auth.services')
const { bcryptPassword } = require('../Services/bcrypt.services')

//signup-post -req-function executes
const createAccount = async (req, res) => {
    try {

        const { name, username, email, password } = req.body;
        let checkRequest = checkRequestBody(req.body);
        if (checkRequest === false) {
            console.log("Check Body True");
            return res.status(400).json({ message: 'Invalid User Data' })
        }

        const userExist = await findUser({ email, username });

        if (userExist.length > 0) {
            console.log("userExist True");
            return res.status(400).json({ message: 'User Exist already try another account/username' })
        }
        const hashedPassword = await bcryptPassword(password);

        const saveNewUser = await saveUser({ name, username, email, hashedPassword })

        const token = generateToken(saveNewUser._id, saveNewUser.name, saveNewUser.username, saveNewUser.email)

        return res.status(201).json({ message: 'Account Created Successfully...', token: token, user: saveNewUser });

    } catch (error) {
        console.log("Error is ", error)
        res.status(500).json({ message: 'Error while saving user ', error: error })
    }
}


//for signin we execute this one  
const verifyLoginAccount = async (req, res) => {
    try {
        console.log("Request hitting....")
        const { email, password } = req.body;
        const checkRequest = checkRequestBody(req.body);

        if (checkRequest === false) {
            return res.status(400).json({ message: 'Invalid User Data' })
        }
        const userExist = await User.findOne({ email: email });
        if (!userExist) {

            return res.status(400).json({ message: 'Create Account Please..' })
        }
        const isPaswdMatched = await bcrypt.compare(password, userExist.password)
        if (!isPaswdMatched) {
            return res.status(400).json({ message: 'Email or Password in Invalid' })
        }

        const token = generateToken(userExist._id, userExist.name, userExist.username, userExist.email)
        return res.status(201).json({ message: 'Verification  Successfull...', token: token, user: userExist })
    } catch (error) {
        res.status(500).json({ message: 'Error while verifying user ', error: error })
    }
}

module.exports = { createAccount, verifyLoginAccount };
</file>

<file path="Backend/Controllers/Comments.controller.js">
const Comment = require('../Models/Comment.model');
const Post = require('../Models/Post.model');
const User = require('../Models/User.model');
const socketManager = require('../socket');
const onlineUsers = require('../onlineUsers');
const Notification = require('../Models/Notification.model');
const mongoose = require('mongoose');

const createComment = async (req, res) => {
    try {
        const { postId, commentText } = req.body;
        const { userId } = req.params; // The user who is commenting

        // 1. Fetch the user who is commenting (to get their username)
        const postCommentBy = await User.findOne({ _id: new mongoose.Types.ObjectId(userId) }, { _id: 0, username: 1 });

        // 2. Fetch the Post and populate the author (to know who to notify)
        const postUser = await Post.findOne({ _id: new mongoose.Types.ObjectId(postId) }).populate('userId', 'username');

        // 3. Create the comment in the database
        const createdComment = await Comment.create({
            userId: userId,
            postId: postId,
            commentText: commentText,
            commentLikes: []
        });

        // 4. Save Notification to Database
        await Notification.create({
            sender: userId,
            receiver: postUser.userId._id,
            notifyType: 'Comment'
        });

        // 5. Socket.io Real-time Notification
        const io = socketManager.getIO();
        const targetSocket = onlineUsers[postUser.userId._id];

        if (targetSocket) {
            io.to(targetSocket).emit('post-comment', {
                username: postCommentBy.username,
                commentText: commentText, // Optional: send the text snippet
                postId: postId
            });
        }

        console.log("Comment Created and Socket Emitted", createdComment);
        return res.status(200).json({ message: 'Success', data: createdComment });

    } catch (error) {
        console.error("Error in createComment:", error);
        return res.status(500).json({ message: 'Failed', error: error.message });
    }
};

const loadComments = async (req, res) => {
    try {
        const { postId } = req.params;
        const comments = await Comment.find({ postId: postId }).populate('userId', 'username');
        return res.status(200).json({ message: 'Success', data: comments });
    } catch (error) {
        console.error("Error in loadComments:", error);
        return res.status(500).json({ message: 'Failed', error: error.message });
    }
};

module.exports = { createComment, loadComments };
</file>

<file path="Backend/Controllers/Follow.controller.js">
const UserFollow = require('../Models/Follow.model');
const User = require('../Models/User.model');
const FollowRequest = require('../Models/FollowRequest.model')
const Notification = require('../Models/Notification.model');
const socketManager = require('../socket');
const onlineUsers = require('../onlineUsers');
const mongoose = require('mongoose');

const sendFollowData = async (req, res) => {
    try {
        const userId = req.params.userId;
        if (!userId || userId == undefined) {
            return res.status(400).json({ message: 'No User Found' });
        }
        const followNfollowing = await UserFollow.findOne({ userId: userId }, { userId: 0, _id: 0 });
        console.log(followNfollowing);
        return res.status(200).json({ message: 'Success', followNfollowing: followNfollowing });
    } catch (error) {
        return res.status(500).json({ message: 'Failed', error: error });
    }
}

const followRequest = async (req, res) => {
    try {
        const follower = req.body.userId;
        const following = req.params.userId;

        // Fetch the following user's account status
        const followingProfile = await User.findOne({ _id: new mongoose.Types.ObjectId(following) }, { _id: 0, accountStatus: 1 });
        if (!followingProfile) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check existing request status
        const existingRequest = await FollowRequest.findOne({
            follower: follower,
            following: following
        });

        let requestStatus = existingRequest ? existingRequest.requestStatus : null;

        // If already following (accepted), allow unfollowing
        if (requestStatus === 'Accepted') {
            // Unfollow logic: remove from Follow collections and update request to 'Rejected' or delete
            let userFollowing = await UserFollow.findOne({ userId: follower });
            if (userFollowing) {
                userFollowing.following = userFollowing.following.filter(id => id.toString() !== following);
                await userFollowing.save();
            }
            let userFollowers = await UserFollow.findOne({ userId: following });
            if (userFollowers) {
                userFollowers.followers = userFollowers.followers.filter(id => id.toString() !== follower);
                await userFollowers.save();
            }
            await FollowRequest.findOneAndUpdate(
                { follower: follower, following: following },
                { $set: { requestStatus: 'Rejected' } }
            );
            return res.status(201).json({ message: 'Unfollowed' });
        }

        // If public account, directly follow (no request needed)
        if (followingProfile.accountStatus === 'public') {
            // Create or update request to 'Accepted'
            await FollowRequest.findOneAndUpdate(
                { follower: follower, following: following },
                { $set: { requestStatus: 'Accepted' } },
                { upsert: true, new: true }
            );

            // Update Follow collections
            await UserFollow.findOneAndUpdate(
                { userId: follower },
                { $addToSet: { following: following } },
                { upsert: true, new: true }
            );
            await UserFollow.findOneAndUpdate(
                { userId: following },
                { $addToSet: { followers: follower } },
                { upsert: true, new: true }
            );

            // Send follow notification (not request)
            await Notification.create({
                sender: follower,
                receiver: following,
                notifyType: 'Follow'  // Assuming you have a 'Follow' type for direct follows
            });

            // Emit socket event for direct follow
            const targetSocketId = onlineUsers[following];
            if (targetSocketId) {
                const io = socketManager.getIO();
                const senderName = await User.findOne({ _id: follower }, { username: 1 });
                io.to(targetSocketId).emit('direct-follow', {
                    senderName: senderName.username,
                    notifyType: 'Follow'
                });
            }

            return res.status(200).json({ message: 'Successfully followed the user' });
        }

        // For private accounts, handle request logic
        if (requestStatus === 'Requested') {
            // Cancel request
            await FollowRequest.findOneAndUpdate(
                { follower: follower, following: following },
                { $set: { requestStatus: 'Rejected' } }
            );
            await Notification.deleteOne({
                sender: follower,
                receiver: following,
                notifyType: 'Follow_Request'
            });
            return res.status(201).json({ message: 'Request cancelled' });
        } else if (requestStatus === 'Rejected' || !existingRequest) {
            // Send new request
            await FollowRequest.findOneAndUpdate(
                { follower: follower, following: following },
                { $set: { requestStatus: 'Requested' } },
                { upsert: true, new: true }
            );
            await Notification.create({
                sender: follower,
                receiver: following,
                notifyType: 'Follow_Request'
            });

            // Emit socket event
            const targetSocketId = onlineUsers[following];
            if (targetSocketId) {
                const io = socketManager.getIO();
                const senderName = await User.findOne({ _id: follower }, { username: 1 });
                io.to(targetSocketId).emit('follow-request', {
                    senderName: senderName.username,
                    notifyType: 'Follow_Request'
                });
            }

            return res.status(200).json({ message: 'Request sent' });
        }

    } catch (error) {
        console.log("Error in sending follow request", error.message);
        return res.status(500).json({ message: `Failed ${error.message}` });
    }
};

const acceptRequest = async (req, res) => {
    try {
        const { sender, receiver } = req.body;
        console.log("Senrder and receiver are", sender, receiver);
        if (!sender || !receiver) {
            return res.status(200).json({ message: 'No Data Sent Properly' })
        }
        // Update request status and remove notification, and update both users' follow docs
        await Promise.all([
            FollowRequest.findOneAndUpdate(
                { follower: sender, following: receiver },
                { $set: { requestStatus: 'Accepted' } }
            ),
            Notification.deleteOne({ sender: sender, receiver: receiver, notifyType: 'Follow_Request' }),
            Notification.create({ sender: receiver, receiver: sender, notifyType: 'Accept_Request' })
        ]);

        // Add receiver to sender's `following` list (create doc if missing)
        const addFollowing = UserFollow.findOneAndUpdate(
            { userId: sender },
            { $addToSet: { following: receiver } },
            { upsert: true, new: true }
        );

        // Add sender to receiver's `followers` list (create doc if missing)
        const addFollower = UserFollow.findOneAndUpdate(
            { userId: receiver },
            { $addToSet: { followers: sender } },
            { upsert: true, new: true }
        );

        await Promise.all([addFollowing, addFollower]);


        const senderSocketId = onlineUsers[sender];
        console.log("Sender id is ", senderSocketId);
        if (senderSocketId) {
            const receiverName = await Notification({ receiver: receiver }, { sender: 0, _id: 0 }).populate('receiver', 'username')
            console.log("Receiver name is ", receiverName.receiver.username);
            const io = socketManager.getIO();
            io.to(senderSocketId).emit('accept-request', {
                receiverName: receiverName.receiver.username

            })
        }

        return res.status(201).json({ message: 'Request Accepted' });
    } catch (error) {
        console.log("Error in accepting request ", error)
        return res.status(500).json({ message: 'Failed ', error: error.message })
    }
}

const rejectRequest = async (req, res) => {
    try {
        const { sender, receiver } = req.body;
        if (!sender || !receiver) {
            return res.status(200).json({ message: 'No Data Sent Properly' })
        }
        Promise.all([
            await FollowRequest.findOneAndUpdate(
                {
                    follower: sender,
                    following: receiver,

                },
                {
                    $set: {
                        requestStatus: 'Rejected'
                    }
                }
            ),
            await Notification.deleteOne({
                sender: sender,
                receiver: receiver,
                notifyType: 'Follow_Request'
            })
        ])

        return res.status(201).json({ message: 'User deleted Successfully..' })
    } catch (error) {
        return res.status(500).json({ message: 'Failed', error: error.message })
    }
}

module.exports = { sendFollowData, followRequest, acceptRequest, rejectRequest };
</file>

<file path="Backend/Controllers/Like.controller.js">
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
</file>

<file path="Backend/Controllers/Message.controller.js">
const Message = require('../Models/Message.model');
const Follow = require('../Models/Follow.model');
const Notification = require('../Models/Notification.model');
const onlineUser = require('../onlineUsers');
const socketManager = require('../socket');


const createMessage = async (req, res) => {
    try {
        const { mesgText, senderId, receiverId } = req.body;

        if (!mesgText || !senderId || !receiverId) {
            return res.status(400).json({ message: 'Failed..' });

        }

        const saveMessage = await Message.create({
            sender: senderId,
            receiver: receiverId,
            text: mesgText
        })
        const mesgNotification = await Notification.create({
            sender: senderId,
            receiver: receiverId,
            notifyType: 'Message'
        })
        //sende message through socket 
        if (saveMessage && mesgNotification) {
            const io = socketManager.getIO();
            const targetSocket = onlineUser[receiverId];
            console.log("targetSocket", targetSocket);
            io.to(targetSocket).emit('send-message', {
                sender: senderId,
                receiver: receiverId,
                text: mesgText
            })

        }



        return res.status(200).json({ message: 'Successfully sent message', message: saveMessage });
    } catch (error) {
        return res.status(500).json({ message: 'Failed messages', error: error })
    }
}

const userChatList = async (req, res) => {
    try {
        const { userId } = req.query;
        console.log("user id =====>",userId)
        const following = await Follow.findOne({ userId: userId }).populate('following', 'username profilePicPathUrl')

        if (following.following.length > 0) {

            return res.status(200).json({ message: 'Success', following: following.following })
        }
        return res.status(200).json({ message: 'No Chat List Exist', following: [] });
    } catch (error) {
        return res.status(500).json({ message: 'Failed', error: error.message })
    }
}

const loadDirectMessages = async (req, res) => {
    try {
        const { senderId, receiverId } = req.query;
        let messages = await Message.find({ $or: [{ sender: receiverId, receiver: senderId }, { sender: senderId, receiver: receiverId }] }).sort({ _id: 1 })
        let userMessages = [...messages]
        await Notification.deleteMany({ sender: senderId, receiver: receiverId });
        userMessages.length > 0 ? userMessages : [];


        return res.status(200).json({ message: 'Success', userMessages: userMessages })
    } catch (error) {
        return res.status(500).json({ message: 'Failed', error: error.message })
    }
}



module.exports = { createMessage, userChatList, loadDirectMessages };
</file>

<file path="Backend/Controllers/Notification.controller.js">
const Notification = require('../Models/Notification.model');
const mongoose = require('mongoose');

const sendNotification = async (req, res) => {
    try {
        const userId = req.params.notifyId;

        const userNotification = await Notification.exists({ receiver: userId });
        if (userNotification) {
            return res.status(200).json({ message: true });
        }
        return res.status(200).json({ message: false });
    } catch (error) {
        return res.status(500).json({ message: 'Failed', error: error.message })
    }
}

const sendDetailedNotifications = async (req, res) => {
    try {
        const userId = req.params.notifyId;
        const userNotification = await Notification.find({ receiver: userId }, { receiver: 0 }).populate('sender', 'username');
        if (userNotification.length > 0) {
            return res.status(200).json({ message: true, notification: userNotification });
        }
        return res.status(200).json({ message: 'Not Notification Exist' });
    } catch (error) {
        return res.status(500).json({ message: 'Failed', error: error.message });
    }
}

const sentMessageCount = async (req, res) => {
    try {
        const { receiverId } = req.query;
        console.log("Receiver is ", receiverId);
        //retreive the distinct sender from the notifications and then send the array lentgh just
        const messageNotify = await Notification.distinct('sender', { receiver: receiverId });
        return res.status(200).json({ message: 'Success', messageNotify: messageNotify });

    } catch (error) {
        return res.status(500).json({ message: 'Failed', error: error.message })
    }
}

const deleteNotifcation = async (req, res) => {
    try {
        const { notificationId } = req.body;
        console.log("Notification id ", notificationId);
        const deleteNotif = await Notification.deleteOne({ _id: new mongoose.Types.ObjectId(notificationId) });
        if (deleteNotif) {

            return res.status(201).json({ message: 'Delte the notification successfully' })
        }
        return res.status(400).json({ message: 'Cannot Delete Notification' })
    } catch (error) {
        console.log("Error on deleting message is ", error)
        return res.status(500).json({ message: 'Failed', error: error })
    }
}

module.exports = { sendNotification, sendDetailedNotifications, sentMessageCount, deleteNotifcation };
</file>

<file path="Backend/Controllers/Post.controller.js">
const Post = require('../Models/Post.model');
const Comments = require('../Models/Comment.model')
const Likes = require('../Models/Like.model');
const Follow = require('../Models/Follow.model')
const User = require('../Models/User.model')
const socketManager = require('../socket');
const onlineUser = require('../onlineUsers');
const { createFilePath, createPostService, updatePost, deletePostFunc } = require('../Services/post.services')


const createPost = async (req, res) => {
    try {
        const userId = req.params.userId;

        if (!userId || userId == undefined) {
            return res.status(400).json({ message: 'No user Found' });
        }
        const { title, description } = req.body;

        const followingDocs = await Follow.findOne({ userId: userId });
        const followingIds = (followingDocs && Array.isArray(followingDocs.following)) ? followingDocs.following : [];


        let filePath = createFilePath(req.file.path);

        const post = await createPostService({ userId, title, description, filePath })


        if (followingIds) {
            const io = socketManager.getIO();
            followingIds.forEach(id => {
                const targetSocketId = onlineUser[id];
                if (targetSocketId) {
                    io.to(targetSocketId).emit('post-upload', {
                        post: post
                    })
                }
            })
        }

        return res.status(201).json({ message: 'Post Created Successfully', post: post });

    } catch (error) {
        return res.status(500).json({ message: `Failed to save Post`, error: error })
    }
}

const sendAllPosts = async (req, res) => {
    try {
        const { userId } = req.query;
        const followDoc = await Follow.findOne({ userId: userId });
        const followingIds = (followDoc && Array.isArray(followDoc.following)) ? followDoc.following : [];

        // Fetch posts from the followed users and include the user's own posts
        const idsToQuery = Array.isArray(followingIds) ? [...followingIds] : [];
        idsToQuery.push(userId);
        const posts = await Post.find({ userId: { $in: idsToQuery } }).sort({ createdAt: -1 });

        if (!posts || posts.length === 0) {
            return res.status(200).json({ message: 'No Post Avalaible' })
        }

        const postIds = posts.map(post => post._id);
        const likes = await Likes.find({ postId: { $in: postIds } }, { _id: 0 });

        const commentGroups = await Comments.aggregate([
            { $match: { postId: { $in: postIds } } },
            {
                $lookup: {
                    from: 'users',
                    localField: 'userId',
                    foreignField: '_id',
                    as: 'user'
                }
            },
            { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
            {
                $project: {
                    _id: 1,
                    postId: 1,
                    commentText: 1,
                    commentLikes: 1,
                    user: { _id: '$user._id', username: '$user.username', name: '$user.name', profilePicPathUrl: '$user.profilePicPathUrl' }
                }
            },
            { $group: { _id: '$postId', comments: { $push: '$$ROOT' } } }
        ]);

        let commentMap = {};
        let likeMap = {};
        for (let group of commentGroups) {
            commentMap[group._id.toString()] = group.comments;
        }
        for (let like of likes) {
            likeMap[like.postId.toString()] = like.likesCounts;
        }

        // Attach author info to each post
        const userIds = Array.from(new Set(posts.map(p => p.userId.toString())));
        const users = await User.find({ _id: { $in: userIds } }, { username: 1, profilePicPathUrl: 1 });
        const userMap = {};
        users.forEach(u => { userMap[u._id.toString()] = u; });

        const postsWithComments = posts.map(post => {
            const postId = post._id.toString();
            const author = userMap[post.userId.toString()];
            return {
                ...post.toObject(),
                username: author ? author.username : undefined,
                profilePicPathUrl: author ? author.profilePicPathUrl : undefined,
                comments: commentMap[postId] || [],
                likes: likeMap[postId] || []
            };
        });


        return res.status(200).json({ message: 'Success', postsWithComments: postsWithComments })
    } catch (error) {
        return res.status(500).json({ message: `Failed while sending post to user`, error: error })
    }
}



const postsByUserId = async (req, res) => {
    try {
        const userId = req.params.userId;

        if (!userId || userId == undefined) {
            return res.status(400).json({ message: 'No user Found' });
        }

        //POST + COMMENTS TO SEND
        const posts = await Post.find({ userId: userId });
        const postIds = posts.map(post => post._id);
        const likes = await Likes.find({ postId: { $in: postIds } }, { _id: 0 });
        console.log("All together likes", likes);
        const commentGroups = await Comments.aggregate([
            { $match: { postId: { $in: postIds } } },
            {
                $lookup: {
                    from: 'users',
                    localField: 'userId',
                    foreignField: '_id',
                    as: 'user'
                }
            },
            { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
            {
                $project: {
                    _id: 1,
                    postId: 1,
                    commentText: 1,
                    commentLikes: 1,
                    user: { _id: '$user._id', username: '$user.username', name: '$user.name', profilePicPathUrl: '$user.profilePicPathUrl' }
                }
            },
            { $group: { _id: '$postId', comments: { $push: '$$ROOT' } } }
        ]);


        let commentMap = {};
        let likeMap = {};
        for (let group of commentGroups) {
            commentMap[group._id.toString()] = group.comments;

        }
        for (let like of likes) {

            likeMap[like.postId.toString()] = like.likesCounts;
        }

        const postsWithComments = posts.map(post => {
            const postId = post._id.toString();

            return {
                ...post.toObject(),
                comments: commentMap[postId] || [],
                likes: likeMap[postId] || []
            };
        });

        if (postsWithComments.length > 0) {
            return res.status(200).json({ message: 'Success', postsWithComments: postsWithComments })
        }

        return res.status(200).json({ message: 'No Post Avalaible' })
    } catch (error) {
        return res.status(500).json({ message: `Failed while sending post to user`, error: error })
    }
}



const editPost = async (req, res) => {
    try {
        const postId = req.params.postId;
        const { title, description } = req.body;
        let filePath = req.file ? createFilePath(req.file.path) : undefined;


        const updatedPost = await Post.findById({ _id: postId });


        if (updatedPost) {
            const filePathToDelete = await updatePost(updatedPost, title, description, filePath)
            await updatedPost.save();
        }
        // const updatedPost = await Post.findByIdAndUpdate({ _id: postId }, { $set: { title: title, description: description, filePath: filePath } })

        return res.status(200).json({ message: 'Success' })

    } catch (error) {
        console.log("Error while Editing Post", error)
        return res.status(500).json({ message: 'Failed to edit Post ', error: error })
    }
}



const deletePost = async (req, res) => {
    try {
        const postId = req.body.postId;
        if (!postId || postId == undefined) {
            return res.status(400).json({ message: 'No user Found' });
        }


        let deletedPost = await Post.findById({ _id: postId });


        if (deletedPost) {
            deletePostFunc(deletedPost);
            deletedPost = await Post.findByIdAndDelete({ _id: postId })
            let deleteComments = await Comments.deleteMany({ postId: postId })
            let deleteLikes = await Likes.deleteMany({ postId: postId })
        }


        return res.status(200).json({ message: 'Post deleted', deletedPost: deletedPost })
    } catch (error) {
        console.log("Error in delting the Post is ", error)
        return res.status(500).json({ message: `Failed while sending post to user`, error: error })
    }
}

module.exports = { createPost, sendAllPosts, postsByUserId, editPost, deletePost };
</file>

<file path="Backend/Controllers/Profile.controller.js">
const User = require('../Models/User.model');
const Post = require('../Models/Post.model');
const fs = require('fs/promises');
const { createFilePath } = require('../Services/post.services');
const FollowRequest = require('../Models/FollowRequest.model');



const editUserProfilePic = async (req, res) => {
    try {
        const { userId, bio } = req.body;

        // safe file extraction
        const filePath = req.file ? req.file.path : null;

        // ---------- VALIDATION ----------
        if (!userId) {
            return res.status(400).json({ message: 'No user id found' });
        }

        // ---------- FIND USER ----------
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // ---------- CHECK IF ANYTHING TO UPDATE ----------
        if (bio === undefined && !filePath) {
            return res.status(400).json({ message: 'Nothing to update' });
        }

        // ---------- UPDATE BIO ----------
        if (bio !== undefined) {
            user.bio = bio;
        }

        // ---------- UPDATE PROFILE PICTURE ----------
        if (filePath) {

            // delete old image if exists
            if (user.profilePicPathUrl) {
                console.log("Profile Picture Url was ", user.profilePicPathUrl)

                fs.unlink(user.profilePicPathUrl, (err) => {
                    if (err) {
                        console.error("Error deleting old image:", err);
                    }
                });
                console.log("User picture deleted Successfully...")
            }

            user.profilePicPathUrl = filePath;
        }

        // ---------- SAVE ----------
        await user.save();

        // ---------- RESPONSE ----------
        return res.status(200).json({
            message: 'Profile updated successfully',
            bio: user.bio,
            profilePicPath: user.profilePicPathUrl
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: 'Failed while updating profile',
            error: error.message
        });
    }
}

const sendUserProfile = async (req, res) => {
    try {
        const { userId } = req.params;
        console.log("Request Hitting...", userId)
        if (!userId || userId == undefined) {
            return res.status(400).json({ message: 'Failed:No user id found' })
        }

        const user = await User.findOne({ _id: userId });

        let profileImageAddress = createFilePath(user.profilePicPathUrl);

        if (user) {
            const requestStatus = await FollowRequest.findOne({ following: userId });
            if (requestStatus) {

                return res.status(200).json({ message: 'Success', accountStatus: user.accountStatus, requestStatus: requestStatus.requestStatus, username: user.username, img: profileImageAddress, bio: user.bio })
            }
            return res.status(200).json({ message: 'Success', accountStatus: user.accountStatus, requestStatus: 'Follow', username: user.username, img: profileImageAddress, bio: user.bio })

        }
        return res.status(400).json({ message: 'User Not Found' })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'Failed while sending Profile ', error: error })
    }

}

module.exports = { editUserProfilePic, sendUserProfile };
</file>

<file path="Backend/Controllers/Settings.controller.js">
const { changeUserAccountStatus } = require('../Services/settings.services')

const changeAccountStatus = async (req, res) => {
    try {
        const { userid } = req.params;
        const { status } = req.body;
        console.log("Account status data ", status, userid);
        const statusUpdated = await changeUserAccountStatus(userid, status)
        if (statusUpdated) {

            return res.status(200).json({ message: 'Success' });
        }
        return res.status(400).json({ message: 'Failed' });
    } catch (error) {
        return res.status(500).json({ message: 'Failed', error: error.message })
    }
}

module.exports = { changeAccountStatus };
</file>

<file path="Backend/Controllers/Suggestions.controller.js">
const { extractSuggestions } = require('../Services/suggestions.services')

const getSuggestions = async (req, res) => {
    try {
        const userId = req.params.userId;

        const suggestions = await extractSuggestions(userId);
        console.log("Suggestions are ", suggestions);
        return res.status(200).json({ message: 'Success', suggestions: suggestions });

    } catch (error) {
        return res.status(200).json({ message: 'Success' })
    }
}

module.exports = { getSuggestions };
</file>

<file path="Backend/Middlewares/jwt.middleware.js">
const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.JWT_SECRET;


function protect(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        console.log(authHeader);
        console.log(SECRET_KEY);
        
        if(!authHeader){
            return res.status(400).json({ message: 'Token Not Found' })
        }

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(400).json({ message: 'Invalid Token' })
        }
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, SECRET_KEY);

        req.user = decoded;
        next();

    } catch (error) {
        console.log(error.message);
        
        return res.status(400).json({ message: `Failed From middleware : ${error}` })
    }
}

module.exports = protect;
</file>

<file path="Backend/Models/Comment.model.js">
const mongoose = require('mongoose');

const PostCommentSchema = mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    postId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        required: true,
        index: true
    },
    commentText: {
        type: String,
        required: true,
        trim: true
    },
    commentLikes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    ]

});

const PostComments = mongoose.model('PostComments', PostCommentSchema);

module.exports = PostComments;
</file>

<file path="Backend/Models/Follow.model.js">
const mongoose = require('mongoose');
const FollowSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    followers: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',

        }
    ],
    following: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',

        }
    ]

});

const UserFollow = mongoose.model('UserFollow', FollowSchema);

module.exports = UserFollow;
</file>

<file path="Backend/Models/FollowRequest.model.js">
const mongoose = require('mongoose');

const FollowRequestSchema = mongoose.Schema({
    follower: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true
    },
    following: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true
    },
    requestStatus: {
        type: String,
        default: 'Follow',
        enum: ["Requested", "Accepted", "Rejected"]
    }
})

const FollowRequest = mongoose.model('FollowRequest', FollowRequestSchema);

module.exports = FollowRequest;
</file>

<file path="Backend/Models/Like.model.js">
const mongoose = require('mongoose');
const PostLikeSchema = mongoose.Schema({
    postId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        required: true
    },
    likesCounts: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    ]

});

const PostLike = mongoose.model('PostLike', PostLikeSchema);

module.exports = PostLike;
</file>

<file path="Backend/Models/Message.model.js">
const mongoose = require('mongoose');
const MessageSchema = mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    text: {
        type: String,
        required: true
    }

});

const Message = mongoose.model('Message', MessageSchema);

module.exports = Message;
</file>

<file path="Backend/Models/Notification.model.js">
const mongoose = require('mongoose');

const NotificationSchema = mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    notifyType: {
        type: String,
        required: true,
        enum: ['Follow', 'Follow_Request', 'Accept_Request', 'Like', 'Message', 'Comment']
    }
});

const Notification = mongoose.model('Notification', NotificationSchema);
module.exports = Notification;
</file>

<file path="Backend/Models/Post.model.js">
const mongoose = require('mongoose');
const PostSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
    },
    description: {
        type: String
    },
    imageUrl: {
        type: String,
        required: true
    },


}, { timestamps: true });

const Post = mongoose.model('Post', PostSchema);

module.exports = Post;
</file>

<file path="Backend/Models/User.model.js">
const mongoose = require('mongoose');
const UserSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true
    },
    profilePicPathUrl: {
        type: String,
    },
    bio: {
        type: String
    },
    accountStatus: {
        type: String,
        default: 'public'
    },
    password: {
        type: String,
        required: true
    }
});

const User = mongoose.model('User', UserSchema);

module.exports = User;
</file>

<file path="Backend/onlineUsers.js">
const onlineUsers = {};

module.exports = onlineUsers
</file>

<file path="Backend/package.json">
{
  "dependencies": {
    "bcrypt": "^6.0.0",
    "cors": "^2.8.6",
    "dotenv": "^17.4.2",
    "express": "^5.2.1",
    "jsonwebtoken": "^9.0.3",
    "mongoose": "^9.5.0",
    "morgan": "^1.10.1",
    "multer": "^2.1.1",
    "socket.io": "^4.8.3"
  }
}
</file>

<file path="Backend/Routes/auth.routes.js">
const express = require('express');
const Router = express.Router();
const { createAccount, verifyLoginAccount } = require('../Controllers/Auth.controller');

Router
    .route('/signup')
    .post(createAccount)

Router
    .route('/login')
    .post(verifyLoginAccount)

module.exports = Router;
</file>

<file path="Backend/Routes/follow.routes.js">
const express = require('express');
const Router = express.Router();
const protect = require('../Middlewares/jwt.middleware');
const { sendFollowData, followRequest, acceptRequest, rejectRequest } = require('../Controllers/Follow.controller')

Router
    .route('/follow/:userId')
    .get(protect,sendFollowData)
    .post(protect,followRequest)
Router
    .route('/reject')
    .put(protect,rejectRequest)

Router
    .route('/accept')
    .put(protect,acceptRequest)

module.exports = Router;
</file>

<file path="Backend/Routes/message.routes.js">
const express = require('express');
const Router = express.Router();
const protect = require('../Middlewares/jwt.middleware');
const { sentMessageCount } = require('../Controllers/Notification.controller');
const { createMessage, userChatList, loadDirectMessages, loadMessageNotifications } = require('../Controllers/Message.controller');

Router
    .route('/send')
    .post(protect, createMessage);

Router
    .route('/chat/list')
    .get(protect, userChatList)

Router
    .route('/load')
    .get(protect, loadDirectMessages)

Router
    .route('/notify-num')
    .get(sentMessageCount)

module.exports = Router;
</file>

<file path="Backend/Routes/notification.routes.js">
const express = require('express');
const Router = express.Router();
const { sendNotification, sendDetailedNotifications, deleteNotifcation } = require('../Controllers/Notification.controller');
const protect = require('../Middlewares/jwt.middleware')

Router
    .route('/:notifyId')
    .get(protect,sendNotification)

Router
    .route('/details/:notifyId')
    .get(protect,sendDetailedNotifications)

Router
    .route('/delete')
    .delete(protect,deleteNotifcation)



module.exports = Router;
</file>

<file path="Backend/Routes/post.routes.js">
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
    .post(protect,upload.single('image'), createPost)
    .get(protect,postsByUserId)

Router
    .route('/delete')
    .delete(protect,deletePost)

Router
    .route('/edit/:postId')
    .put(protect,upload.single('image'), editPost)



module.exports = Router;
</file>

<file path="Backend/Routes/profile.routes.js">
const express = require('express');
const Router = express.Router();
const protect = require('../Middlewares/jwt.middleware');
const upload = require('../Services/multer.services');
const { getSuggestions } = require('../Controllers/Suggestions.controller');
const { editUserProfilePic, sendUserProfile } = require('../Controllers/Profile.controller');
const { postsByUserId } = require('../Controllers/Post.controller');
const { changeAccountStatus } = require('../Controllers/Settings.controller');


Router
    .route('/profile/:userId')
    .put(protect,upload.single('image'), editUserProfilePic)
    .get(protect,sendUserProfile)

Router
    .route('/posts/:userId')
    .get(protect,postsByUserId)

Router
    .route('/suggestions/:userId')
    .get(protect,getSuggestions)

Router
    .route('/accountStatus/:userid')
    .patch(protect,changeAccountStatus)


module.exports = Router;
</file>

<file path="Backend/server.js">
const app = require('./app');
const http = require('http');
const socketManager = require('./socket');
const onlineUsers = require('./onlineUsers');

const server = http.createServer(app);

const io = socketManager.init(server);



io.on("connection", (socket) => {
    console.log("User Connected: ", socket.id);

    // Register User

    socket.on("register", (userId) => {
        onlineUsers[userId] = socket.id;
        socket.userId = userId;
        console.log("User registered: ", userId);
    });

    socket.on("disconnect", () => {
        if (socket.userId) {
            delete onlineUsers[socket.userId];
            console.log("User disconnected..", socket.userId);
        }
    })
})

server.listen(8000, () => {
    console.log("Server is Listening...")
})
</file>

<file path="Backend/Services/auth.services.js">
const User = require('../Models/User.model');

exports.checkRequestBody = ({ req }) => {
    for (let key in req) {
        if (req.body[key] == '') {
            return false;
        }
    }
    return true;
}

exports.findUser = async ({ email, username }) => {
    const userExist = await User.find({ $or: [{ email: email, username: username }] });
    console.log("User Exist ", userExist)
    return userExist
}

exports.saveUser = async ({ name, username, email, hashedPassword }) => {
    const saveUser = await User.create({
        name: name,
        username: username,
        email:email,
        profilePicPathUrl: '',
        bio: '',
        accountStatus:'public',
        password: hashedPassword,
    })
    return saveUser;
}
</file>

<file path="Backend/Services/bcrypt.services.js">
const bcrypt = require('bcrypt');

exports.bcryptPassword = async (password) => {
    const hashedPswd = await bcrypt.hash(password, 12);
    return hashedPswd;
}
</file>

<file path="Backend/Services/jwt.services.js">
const jwt = require('jsonwebtoken')

exports.generateToken = (id, name, username, email) => {
    try {
        const token = jwt.sign(
            {
                userId: id,
                username: username,
                name: name,
                email: email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRY
            }

        )
        console.log("Token created Successfully..")
        return token;
    } catch (error) {
        console.log("Error while making the JWT token ", error)
        return error;
    }
}
</file>

<file path="Backend/Services/multer.services.js">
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
        cb(null, file.fieldname + '-' + uniqueSuffix + file.originalname)
    }
});

const upload = multer({ storage: storage })


module.exports = upload;
</file>

<file path="Backend/Services/post.services.js">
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

exports.createPostService = async ({ userId, title, description, filePath }) => {
    const post = await Post.create({
        userId: userId,
        title: title,
        description: description,
        imageUrl: filePath
    })
    return post;
}

exports.updatePost = async (updatedPost, title, description, filePath) => {
    const filename = path.basename(updatedPost.imageUrl);
    const filePathToDelete = path.join(__dirname, '..', 'Services', 'uploads', filename);
    await fs.unlink(filePathToDelete, (err) => {
        console.log("Error while deleting Post Pic ", err)
    })
    updatedPost.title = title;
    updatedPost.description = description;
    updatedPost.imageUrl = filePath;

}

exports.deletePostFunc = async (deletedPost) => {
    const filename = path.basename(deletedPost.imageUrl);
    const filePath = path.join(__dirname, '..', 'Services', 'uploads', filename);
    fs.unlink(filePath, (err) => {
        console.log("Error while deleting Post Pic ", err)
    })

}
</file>

<file path="Backend/Services/settings.services.js">
const User = require('../Models/User.model');

exports.changeUserAccountStatus = async (userId, status) => {

    const userAccountUpdate = await User.updateOne({ _id: userId }, { $set: { accountStatus: status } });
    let isUpdated = false;
    if (userAccountUpdate.matchedCount > 0) {
        isUpdated = true;
    }
    return isUpdated;
}
</file>

<file path="Backend/Services/suggestions.services.js">
const Follow = require('../Models/Follow.model');
const User = require('../Models/User.model');
const mongoose = require('mongoose');

exports.extractSuggestions = async (userId) => {

    const userFollowDoc = await Follow.findOne({ userId: userId });


    let excludeIds = [new mongoose.Types.ObjectId(userId)];

    if (userFollowDoc && userFollowDoc.following.length > 0) {
        excludeIds = excludeIds.concat(userFollowDoc.following);
    }


    const suggestions = await User.find({
        _id: { $nin: excludeIds }
    }, {
        email: 0,
        bio: 0,
        password: 0
    });

    console.log(`Found ${suggestions.length} suggestions for user ${userId}`);
    return suggestions;
};
</file>

<file path="Backend/socket.js">
let io;

module.exports = {
    init: (server) => {
        io = require("socket.io")(server, {
            cors: { origin: '*' }
        });
        return io;
    },
    getIO: () => {
        if (!io) {
            throw new Error("Socket.io not initialized!")
        }
        return io;
    }
}
</file>

<file path="Frontend/app/.gitignore">
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
</file>

<file path="Frontend/app/eslint.config.js">
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
</file>

<file path="Frontend/app/index.html">
<!doctype html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="stylesheet" href="./src/index.css">
  <title>app</title>
</head>

<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>

</html>
</file>

<file path="Frontend/app/package.json">
{
  "name": "app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "@tailwindcss/vite": "^4.2.4",
    "lucide-react": "^1.11.0",
    "react": "^19.2.5",
    "react-dom": "^19.2.5",
    "react-hook-form": "^7.74.0",
    "react-router-dom": "^7.14.2",
    "socket.io-client": "^4.8.3",
    "tailwindcss": "^4.2.4"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/react": "^19.2.14",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.1",
    "eslint": "^10.2.1",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.2",
    "globals": "^17.5.0",
    "vite": "^8.0.10"
  }
}
</file>

<file path="Frontend/app/README.md">
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
</file>

<file path="Frontend/app/src/App.css">

</file>

<file path="Frontend/app/src/App.jsx">
import { RouterProvider } from "react-router-dom"
import { router } from "./Routes/app.routes.jsx"

function App() {


  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
</file>

<file path="Frontend/app/src/Components/AccountStatus.jsx">
import { useState, useEffect } from 'react';
import { updateAccountStatus } from '../Services/setting.services';

const AccountStatus = () => {
    const [isPrivate, setIsPrivate] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            const user = JSON.parse(userStr);
            setIsPrivate(user.accountStatus === 'private');
        }
    }, []);

    const handleToggle = async () => {
        const userStr = localStorage.getItem('user');
        if (!userStr) return;

        const user = JSON.parse(userStr);
        const newStatus = !isPrivate ? 'private' : 'public';
        
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const responseData = await updateAccountStatus(user._id, newStatus);
            
            if (responseData.response && responseData.response.status === 200) {
                setIsPrivate(!isPrivate);
                
                // Update localStorage
                const updatedUser = { ...user, accountStatus: newStatus };
                localStorage.setItem('user', JSON.stringify(updatedUser));
                
                setMessage({ type: 'success', text: `Account is now ${newStatus}` });
            } else {
                setMessage({ type: 'error', text: responseData.result?.message || 'Failed to update status' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An error occurred' });
        } finally {
            setLoading(false);
            // Clear message after 3 seconds
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 max-w-md w-full">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">Private Account</h3>
                    <p className="text-sm text-gray-500 mt-1">
                        {isPrivate 
                            ? "Only people you approve can see your photos and videos." 
                            : "Anyone can see your photos and videos."}
                    </p>
                </div>
                
                <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={isPrivate}
                        onChange={handleToggle}
                        disabled={loading}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
            </div>

            {loading && (
                <div className="mt-4 flex items-center gap-2 text-sm text-blue-600">
                    <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    Updating...
                </div>
            )}

            {message.text && (
                <div className={`mt-4 p-3 rounded-lg text-sm ${
                    message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}>
                    {message.text}
                </div>
            )}
        </div>
    );
};

export default AccountStatus;
</file>

<file path="Frontend/app/src/Components/ChatArea.jsx">
import { memo, useEffect, useState } from 'react';
import { sendMessage, loadMessages } from '../Services/message.services';
import { getSocket } from '../socket';

const ChatArea = ({ user }) => {

    const [messages, setMessages] = useState([]);


    const [data, setData] = useState({
        senderId: '',
        receiverId: '',
        mesgText: ''
    });


    const userStr = localStorage.getItem('user');
    const loggedInId = userStr ? (JSON.parse(userStr)._id || JSON.parse(userStr).id) : null;

    useEffect(() => {
        const fetchMessages = async () => {
            if (!loggedInId || !user) return;
            const receiverId = user._id || user.id;
            const resData = await loadMessages(loggedInId, receiverId);
            if (resData.response && resData.response.status >= 200 && resData.response.status < 300) {
                setMessages(resData.result.userMessages || []);
            }
        };
        fetchMessages();
    }, [loggedInId, user]);

    useEffect(() => {
        const socket = getSocket();
        if (socket) {
            const handleNewMessage = (newMessage) => {
                const currentChatUserId = user._id || user.id;
                // Only add message if it's from the person we're currently chatting with
                if (newMessage.sender === currentChatUserId) {
                    setMessages((prev) => [...prev, newMessage]);
                }
            };

            socket.on('send-message', handleNewMessage);

            return () => {
                socket.off('send-message', handleNewMessage);
            };
        }
    }, [user]);

    const sendMessageRequest = async () => {
        try {
            if (!loggedInId || !data.mesgText.trim()) return;
            const messageData = {
                senderId: loggedInId,
                receiverId: user._id || user.id,
                mesgText: data.mesgText
            };
            // Send to backend
            const responseData = await sendMessage(messageData);
            const { result, response } = responseData;
            if (response && response.status >= 200 && response.status < 300) {
                const newMessage = result.message || { sender: loggedInId, text: data.mesgText };
                setMessages(prev => [...prev, newMessage]);
                setData(prev => ({ ...prev, mesgText: '' }));
            }
        } catch (error) {
            console.log(error);
        }
    };


    const handleChange = (e) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="flex flex-col h-full bg-gray-900 text-white">

            <div className="p-4 border-b border-gray-800 bg-gray-900 sticky top-0">
                <h2 className="text-lg font-bold">{user.username || "Select a Chat"}</h2>
            </div>


            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {messages.map((msg, index) => {
                    const isMe = (msg.userId || msg.sender) === loggedInId;

                    return (
                        <div
                            key={index}
                            className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm shadow-md ${isMe
                                    ? 'bg-blue-600 text-white rounded-tr-none'
                                    : 'bg-gray-800 text-gray-200 rounded-tl-none'
                                    }`}
                            >
                                <p>{msg.text}</p>
                                <span className="text-[10px] opacity-50 block mt-1 text-right">
                                    12:00 PM
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>


            <div className="p-4 bg-gray-900 border-t border-gray-800">
                <div className="flex items-center gap-2 bg-gray-800 rounded-full px-4 py-2">
                    <input
                        type="text"
                        name="mesgText"
                        value={data.mesgText}
                        onChange={handleChange}
                        placeholder="Type a message..."
                        className="flex-1 bg-transparent border-none outline-none text-sm py-1"
                    />
                    <button
                        onClick={sendMessageRequest}
                        className="text-blue-500 font-semibold hover:text-blue-400 transition-colors cursor-pointer"
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
};

export default memo(ChatArea);
</file>

<file path="Frontend/app/src/Components/ChatUserList.jsx">
import { memo, useState } from 'react';
import defaultAvatar from '../assets/user.png'

const ChatUserList = ({ users, enableChatArea, selectChatUser }) => {
    const [activeUser, setActiveUser] = useState(null);


    const selectChatArea = (userId, username) => {
        enableChatArea(true);
        selectChatUser({ id: userId, username: username })
        setActiveUser(userId);
    }

    return (

        <div className="w-100 h-screen bg-gray-950 border-r border-gray-800 p-3 flex flex-col text-gray-100">

            <div className="px-3 pb-4 pt-2">
                <h2 className="text-xl font-bold tracking-tight">Messages</h2>
            </div>

            <ul className="space-y-1 overflow-y-auto custom-scrollbar">
                {users.map((user) => {
                    const isActive = activeUser === user._id;

                    return (
                        <li key={user._id}>
                            <button
                                onClick={() => selectChatArea(user._id, user.username)}
                                className={`
                                    w-full cursor-pointer flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ease-in-out group
                                    ${isActive ? 'bg-gray-800 shadow-sm' : 'hover:bg-gray-800/50 bg-transparent'}
                                `}
                            >
                                <div className="relative shrink-0">
                                    <img
                                        src={user.src || defaultAvatar}

                                        alt={`${user.name}'s avatar`}
                                        loading="lazy"
                                        className="w-12 h-12 rounded-full object-cover border border-gray-700"
                                    />

                                </div>

                                <div className="flex flex-col items-start overflow-hidden w-full">
                                    <span className={`font-semibold truncate w-full text-left ${isActive ? 'text-white' : 'text-gray-200 group-hover:text-white'}`}>
                                        {user.username}
                                    </span>

                                    <span className="text-sm text-gray-400 truncate w-full text-left">
                                        Tap to chat...
                                    </span>
                                </div>
                            </button>
                        </li>
                    )
                })}
            </ul>
        </div>
    );
};

export default memo(ChatUserList);
</file>

<file path="Frontend/app/src/Components/CommentArea.jsx">
import { memo, useState, useEffect } from 'react';
import CommentList from './CommentList';
import CommentInput from './CommentInput';
import { loadPostComment } from '../Services/post.services';

const CommentArea = ({ postId, onClose }) => {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchComments = async () => {
        setLoading(true);
        const userStr = localStorage.getItem('user');
        const currentUser = userStr ? JSON.parse(userStr) : null;
        const userId = currentUser?._id || currentUser?.id;

        try {
            const responseData = await loadPostComment(postId, userId);
            if (responseData.response && responseData.response.status === 200) {
                setComments(responseData.result.data || []);
            }
        } catch (error) {
            console.error("Failed to load comments", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComments();
    }, []);

    useEffect(() => {
        if (postId) {
            fetchComments();
        }
    }, [postId]);

    return (
        <div className="border-t border-gray-200 rounded-b-2xl overflow-hidden">

            <div className="px-5 py-2 bg-gray-50 border-b border-gray-200">
                <h2 className="text-sm font-semibold text-gray-700">Comments</h2>
            </div>

            {loading ? (
                <div className="p-4 text-center text-sm text-gray-500">Loading comments...</div>
            ) : (
                <CommentList comments={comments} />
            )}

            {/* Input Bar */}
            <CommentInput postId={postId} onCommentAdded={fetchComments} />

        </div>
    );
};

export default memo(CommentArea);
</file>

<file path="Frontend/app/src/Components/CommentButton.jsx">
import { memo } from 'react';
import { MessageCircle } from 'lucide-react';

const CommentButton = ({ isOpen, onToggle }) => {
  return (
    <button
      type="button"
      className={`flex items-center gap-2 cursor-pointer transition ${isOpen ? 'text-blue-500' : 'text-gray-500 hover:text-blue-500'
        }`}
      onClick={onToggle}
    >
      <MessageCircle className="w-6 h-6" />
      <span className="text-sm font-medium">Comment</span>
    </button>
  );
};

export default memo(CommentButton);
</file>

<file path="Frontend/app/src/Components/CommentInput.jsx">
import { memo, useState } from 'react';
import { Send } from 'lucide-react';
import { postComment } from '../Services/post.services';

const CommentInput = ({ postId, onCommentAdded }) => {

    const [text, setText] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (!text.trim() || isLoading) return;
        
        const userStr = localStorage.getItem('user');
        const currentUser = userStr ? JSON.parse(userStr) : null;
        const userId = currentUser?._id || currentUser?.id;
        
        if (!userId || !postId) return;

        setIsLoading(true);
        try {
            const responseData = await postComment(userId, postId, text);
            const { response } = responseData;
            
            if (response && response.status >= 200 && response.status < 300) {
                setText('');
                if (onCommentAdded) onCommentAdded();
            } else {
                if (onCommentAdded) onCommentAdded();
                console.error("Failed to post comment");
            }
        } catch (error) {
            console.error("Error posting comment:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const profilePicUrl = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).profilePicPathUrl : "";
    const displayPic = profilePicUrl ? `http://localhost:8000/${profilePicUrl.replace(/\\/g, '/')}` : "https://via.placeholder.com/32";

    return (
        <div>
            <div className="bg-gray-50 border-t border-gray-200 px-5 py-3">
                <div className="flex items-center gap-2 w-[95%] mx-auto">

                    <div className="w-8 h-8 rounded-full bg-gray-300 shrink-0 overflow-hidden">
                        <img
                            src={displayPic}
                            alt="me"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Write a comment..."
                        className="flex-1 px-4 py-2 text-sm text-gray-900 bg-white border border-gray-200 rounded-full outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />

                    <button
                        onClick={handleSend}
                        className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition disabled:opacity-40"
                        disabled={!text.trim() || isLoading}
                    >
                        <Send className="w-4 h-4" />
                    </button>

                </div>
            </div>
        </div>
    );
};

export default memo(CommentInput);
</file>

<file path="Frontend/app/src/Components/CommentList.jsx">
import { memo } from 'react';

const CommentList = ({ comments }) => {
    return (
        <div>
            <div className="max-h-50 overflow-y-auto bg-white px-5 py-3 space-y-3">
                {comments && comments.length > 0 ? (
                    comments.map(comment => {
                        const profilePicUrl = comment?.userId?.profilePicPathUrl 
                            ? `http://localhost:8000/${comment.userId.profilePicPathUrl.replace(/\\/g, '/')}` 
                            : "https://via.placeholder.com/32";
                            
                        return (
                            <div key={comment._id} className="flex gap-3 items-start">
                                <div className="w-8 h-8 rounded-full bg-gray-300 shrink-0 overflow-hidden">
                                    <img
                                        src={profilePicUrl}
                                        alt="user"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="bg-gray-100 rounded-2xl px-4 py-2 w-full">
                                    <p className="text-xs font-semibold text-gray-800 mb-0.5">{comment?.userId?.username || 'Unknown'}</p>
                                    <p className="text-sm text-gray-600">{comment.commentText}</p>
                                </div>
                            </div>
                        )
                    })
                ) : (
                    <p className="text-sm text-gray-500 text-center py-2">No comments yet. Be the first to comment!</p>
                )}
            </div>
        </div>
    );
};

export default memo(CommentList);
</file>

<file path="Frontend/app/src/Components/CreateAccountForm.jsx">
import { memo, useState } from 'react';
import { useForm } from 'react-hook-form'
import { Eye, EyeOff } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom';
import { signupRequest } from '../Services/auth.services';
import { saveUserToLocalStorage } from '../utils/auth'

const CreateAccountForm = () => {
    const [formData, setFormData] = useState({});
    const [darkMode, setDarkMode] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setConfirmShowPassword] = useState(false);
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm();



    const submitForm = async (data) => {
        try {
            const responseData = await signupRequest(data);

            const { result, response } = responseData;
            if (response && response.status >= 200 && response.status < 300) {
                console.log("Success:", result);
                saveUserToLocalStorage(result);
                navigate("/login");
            } else {
                console.error("Signup failed:", result);
            }
        } catch (error) {
            console.error("Critical error in submitForm:", error);
        }
    }

    const emailRegex = /^\S+@\S+\.\S+$/
    const usernameRegex = /^(?=.*\d)[a-zA-Z0-9_]+$/
    const passwordRegex = /^(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/

    return (
        <div >

            <div className={`min-h-screen flex items-center justify-center bg-gray-100 ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}>
                <div className={`w-full max-w-md p-6 rounded-xl shadow-md ${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
                    }`}>

                    <h2 className={`text-2xl font-semibold text-center mb-6 ${darkMode ? 'text-white' : 'text-black'
                        }`}>
                        Create Account
                    </h2>
                    <button
                        type="button"
                        onClick={() => setDarkMode(!darkMode)}
                        className="cursor-pointer  rounded-full transition "
                    >
                        Toggle Theme
                    </button>
                    <form onSubmit={handleSubmit(submitForm)}>
                        {/* register your input into the hook by invoking the "register" function */}

                        <input
                            type="text"
                            placeholder="Enter your name"
                            {...register("name", {
                                required: 'Name is required',
                                minLength: {
                                    value: 2,
                                    message: 'At least 2 character name'
                                }
                            })}
                            className={`w-full my-3 px-4 py-2 border rounded-md outline-none focus:ring-2 ${darkMode
                                ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-400"
                                : "bg-white border-gray-300 text-black focus:ring-blue-500"
                                }`}
                        />
                        {errors.name?.message && <span className="text-sm text-red-500 mt-1">{errors.name.message}</span>}

                        <input
                            type="text"
                            placeholder="Enter your username"
                            {
                            ...register('username', {
                                required: 'Username is required',
                                minLength: {
                                    value: 3,
                                    message: 'Atleast 3 Characters Required'
                                },
                                pattern: {
                                    value: usernameRegex,
                                    message: 'Must have atleast 1 number'
                                }
                            })
                            }
                            className={`w-full my-3 px-4 py-2 border rounded-md outline-none focus:ring-2 ${darkMode
                                ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-400"
                                : "bg-white border-gray-300 text-black focus:ring-blue-500"
                                }`}
                        />
                        {errors.username?.message && <span className="text-sm text-red-500 mt-1">{errors.username.message}</span>}

                        <input
                            type="email"
                            placeholder="Enter your Email"
                            {
                            ...register('email', {
                                required: 'Email is required',

                                pattern: {
                                    value: emailRegex,
                                    message: 'Must be valid email address'
                                }
                            })
                            }
                            className={`w-full my-3 px-4 py-2 border rounded-md outline-none focus:ring-2 ${darkMode
                                ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-400"
                                : "bg-white border-gray-300 text-black focus:ring-blue-500"
                                }`}
                        />
                        {errors.email?.message && <span className="text-sm text-red-500 mt-1">{errors.email.message}</span>}

                        <div className='relative'>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your Password"
                                {
                                ...register('password', {
                                    required: 'Password is required',

                                    pattern: {
                                        value: passwordRegex,
                                        message: "Min 8 chars, include 1 number & 1 special character"
                                    }
                                })
                                }
                                className={`w-full my-3 px-4 py-2 border rounded-md outline-none focus:ring-2 ${darkMode
                                    ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-400"
                                    : "bg-white border-gray-300 text-black focus:ring-blue-500"
                                    }`}
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer">
                                {showPassword ? (
                                    <EyeOff onClick={() => setShowPassword(false)} />
                                ) : (
                                    <Eye onClick={() => setShowPassword(true)} />
                                )}
                            </div>

                        </div>


                        {errors.password?.message && <span className="text-sm text-red-500 mt-1">{errors.password.message}</span>}

                        <div className='relative'>
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                placeholder="Confirm password"
                                {
                                ...register('confirmPassword', {
                                    required: 'Confirm password is required',
                                    validate: (value) =>
                                        value === watch('password') || 'password do not match'

                                })
                                }
                                className={`w-full my-3 px-4 py-2 border rounded-md outline-none focus:ring-2 ${darkMode
                                    ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-400"
                                    : "bg-white border-gray-300 text-black focus:ring-blue-500"
                                    }`}
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer">
                                {showConfirmPassword ? (
                                    <EyeOff onClick={() => setConfirmShowPassword(false)} />
                                ) : (
                                    <Eye onClick={() => setConfirmShowPassword(true)} />
                                )}
                            </div>
                        </div>

                        {errors.confirmPassword?.message && <span className="text-sm text-red-500 mt-1">{errors.confirmPassword.message}</span>}

                        <button
                            type='submit'
                            className="w-full my-3 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Creating' : ' Creating Account'}
                        </button>

                        <p>Already have an Account? <b><Link to={'/login'}>Log in</Link></b></p>
                    </form>

                </div>
            </div>

        </div>
    )
};

export default memo(CreateAccountForm);
</file>

<file path="Frontend/app/src/Components/EditProfileForm.jsx">
import { memo, useState, useRef } from 'react';
import { Camera, X, UserCircle } from 'lucide-react';

const EditProfileForm = ({ user, onClose, onUpdate }) => {
    const [bio, setBio] = useState(user?.bio || '');
    const [imagePreview, setImagePreview] = useState(
        user?.profilePicPathUrl
            ? `http://localhost:8000/uploads${user.profilePicPathUrl.startsWith('/') ? '' : '/'}${user.profilePicPathUrl.replace(/\\/g, '/')}`
            : ''
    );
    const [imageFile, setImageFile] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const fileInputRef = useRef(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Mocking the update process for now
        // We will add the actual API call logic in the next step
        setTimeout(() => {
            onUpdate({ ...user, bio });
            setIsSubmitting(false);
        }, 1000);
    };

    return (
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-4 border-b bg-gray-50">
                <h2 className="text-md font-bold text-gray-800">Edit Profile</h2>
                <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition">
                    <X className="w-5 h-5 text-gray-500" />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-5">
                {/* Image Section */}
                <div className="flex flex-col items-center">
                    <div
                        className="relative group cursor-pointer"
                        onClick={() => fileInputRef.current.click()}
                    >
                        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-md">
                            {
                                imagePreview ? (
                                    <img
                                        src={imagePreview}
                                        alt="Profile Preview"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                                        <UserCircle className="w-10 h-10 text-gray-400" />
                                    </div>
                                )
                            }
                        </div>
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera className="w-5 h-5 text-white" />
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            onChange={handleImageChange}
                            accept="image/*"
                        />
                    </div>
                    <p className="text-[10px] font-bold text-blue-600 mt-2 uppercase tracking-tight">Change Profile Photo</p>
                </div>

                {/* Bio Section */}
                <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Bio</label>
                    <textarea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-400 outline-none transition min-h-[80px] text-gray-700 resize-none"
                        placeholder="Write something about yourself..."
                    />
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-4 py-2 border border-gray-100 text-gray-500 rounded-xl text-xs font-bold hover:bg-gray-50 transition"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-black transition disabled:opacity-50 shadow-lg"
                    >
                        {isSubmitting ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default memo(EditProfileForm);
</file>

<file path="Frontend/app/src/Components/Like.jsx">
import { memo, useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { postLike } from '../Services/post.services';
import { getSocket } from '../socket';

const Like = ({ likeCount, isLiked, postId, userId }) => {
    const [islike, setIsLiked] = useState(isLiked);
    const [currentLikeCount, setCurrentLikeCount] = useState(likeCount);
    const [isLoading, setIsLoading] = useState(false);

    // Keep local state in sync with props if they change (e.g., page refresh or parent re-fetch)
    useEffect(() => {
        setIsLiked(isLiked);
        setCurrentLikeCount(likeCount);
    }, [isLiked, likeCount]);

    useEffect(() => {
        const socket = getSocket();
        if (!socket) return;

        const handleLiveLike = (data) => {
            // Compare string IDs to be safe
            if (String(data.postId) === String(postId)) {
                console.log(`[Socket] Received live like for post ${postId}:`, data.likesCount);
                setCurrentLikeCount(data.likesCount);
            }
        };

        socket.on('post-liked', handleLiveLike);

        return () => {
            socket.off('post-liked', handleLiveLike);
        };
    }, [postId]);

    const handleLike = async () => {
        if (!userId || !postId || isLoading) return;
        
        setIsLoading(true);
        // Optimistic update
        const newIsLiked = !islike;
        setIsLiked(newIsLiked);
        setCurrentLikeCount((count) => newIsLiked ? count + 1 : count - 1);

        try {
            const responseData = await postLike(postId, userId);
            const { response } = responseData;
            
            if (!(response && response.status >= 200 && response.status < 300)) {
                // Revert optimistic update if it failed
                setIsLiked(!newIsLiked);
                setCurrentLikeCount((count) => !newIsLiked ? count + 1 : count - 1);
                console.error("Failed to like post");
            }
        } catch (error) {
            console.error("Error liking post:", error);
            // Revert optimistic update
            setIsLiked(!newIsLiked);
            setCurrentLikeCount((count) => !newIsLiked ? count + 1 : count - 1);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center gap-2">

            <button
                onClick={handleLike}
                disabled={isLoading}
                className="cursor-pointer disabled:opacity-50 transition-transform active:scale-125"
            >
                <Heart className={`w-6 h-6 transition-all duration-300 ${islike ? 'fill-red-500 stroke-red-500 scale-110' : 'fill-transparent stroke-gray-600'}`} />
            </button>

            <span className="text-sm text-gray-700 font-bold min-w-[1ch]">
                {currentLikeCount}
            </span>

        </div>
    );
};

export default memo(Like);
</file>

<file path="Frontend/app/src/Components/LoginForm.jsx">
import { memo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { signinRequest } from '../Services/auth.services';
import { saveUserToLocalStorage } from '../utils/auth';
import { useAuth } from '../context/auth.context';

const LoginForm = () => {
    const { login } = useAuth();
    const [formData, setFormData] = useState({});
    const [darkMode, setDarkMode] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm();

    // for api calling here we will invoke the function from the services 
    const submitForm = async (data) => {
        try {
            const responseData = await signinRequest(data);

            const { result, response } = responseData;
            if (response && response.status >= 200 && response.status < 300) {
                console.log("Success:", result);
                saveUserToLocalStorage(result);
                login(result.user);
                navigate("/", { replace: true });
            } else {
                console.error("Login failed:", result);
            }
        } catch (error) {
            console.error("Critical error in submitForm:", error);
        }
    }
    const emailRegex = /^\S+@\S+\.\S+$/
    const usernameRegex = /^(?=.*\d)[a-zA-Z0-9_]+$/
    const passwordRegex = /^(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/

    return (
        <div >

            <div className={`min-h-screen flex items-center justify-center bg-gray-100 ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}>
                <div className={`w-full max-w-md p-6 rounded-xl shadow-md ${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
                    }`}>

                    <h2 className={`text-2xl font-semibold text-center mb-6 ${darkMode ? 'text-white' : 'text-black'
                        }`}>
                        Login Account
                    </h2>
                    <button
                        type="button"
                        onClick={() => setDarkMode(!darkMode)}
                        className="cursor-pointer  rounded-full transition "
                    >
                        Toggle Theme
                    </button>
                    <form onSubmit={handleSubmit(submitForm)}>
                        <input
                            type="email"
                            placeholder="Enter your Email"
                            {
                            ...register('email', {
                                required: 'Email is required',

                                pattern: {
                                    value: emailRegex,
                                    message: 'Must be valid email address'
                                }
                            })
                            }
                            className={`w-full my-3 px-4 py-2 border rounded-md outline-none focus:ring-2 ${darkMode
                                ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-400"
                                : "bg-white border-gray-300 text-black focus:ring-blue-500"
                                }`}
                        />
                        {errors.email?.message && <span className="text-sm text-red-500 mt-1">{errors.email.message}</span>}

                        <div className='relative'>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your Password"
                                {
                                ...register('password', {
                                    required: 'Password is required',

                                    pattern: {
                                        value: passwordRegex,
                                        message: "Min 8 chars, include 1 number & 1 special character"
                                    }
                                })
                                }
                                className={`w-full my-3 px-4 py-2 border rounded-md outline-none focus:ring-2 ${darkMode
                                    ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-400"
                                    : "bg-white border-gray-300 text-black focus:ring-blue-500"
                                    }`}
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer">
                                {showPassword ? (
                                    <EyeOff onClick={() => setShowPassword(false)} />
                                ) : (
                                    <Eye onClick={() => setShowPassword(true)} />
                                )}
                            </div>

                        </div>


                        {errors.password?.message && <span className="text-sm text-red-500 mt-1">{errors.password.message}</span>}


                        <button
                            type='submit'
                            className="w-full my-3 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Logging' : ' Login'}
                        </button>
                        <p>Not Registered? <b><Link to={'/signup'}>Create Account</Link></b></p>
                    </form>

                </div>
            </div>

        </div>
    )
};

export default memo(LoginForm);
</file>

<file path="Frontend/app/src/Components/Navbar.jsx">
import { memo, useState, useEffect } from 'react';
import logo from '../assets/balloon.png';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, LogOut } from 'lucide-react';
import { useAuth } from '../context/auth.context';
import Notification from './Notification';
import { checkNotifications } from '../Services/notification.services';
import { getSocket } from '../socket';

const Navbar = ({ darkMode, setDarkMode, onOpenPostForm }) => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);
    const [hasNewNotifications, setHasNewNotifications] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (!userStr) return;
        const user = JSON.parse(userStr);

        // Initial check for red dot
        const fetchInitialStatus = async () => {
            const response = await checkNotifications(user._id);
            if (response.message === true) {
                setHasNewNotifications(true);
            }
        };
        fetchInitialStatus();

        // Socket listeners
        const socket = getSocket();
        if (socket) {
            const handleNotify = () => {
                setHasNewNotifications(true);
            };

            socket.on('follow-request', handleNotify);
            socket.on('direct-follow', handleNotify);
            socket.on('accept-request', handleNotify);
            socket.on('post-comment', handleNotify);
            socket.on('like-post', handleNotify);

            return () => {
                socket.off('follow-request', handleNotify);
                socket.off('direct-follow', handleNotify);
                socket.off('accept-request', handleNotify);
                socket.off('post-comment', handleNotify);
                socket.off('like-post', handleNotify);
            };
        }
    }, []);

    const handleBellClick = () => {
        setShowNotifications(!showNotifications);
        if (!showNotifications) {
            setHasNewNotifications(false);
        }
    };

    return (
        <nav className={`flex items-center justify-between px-6 py-3 shadow-md transition-colors duration-300 relative ${darkMode ? 'bg-gray-900 text-white border-b border-gray-800' : 'bg-white text-gray-800'
            }`}>

           
            <Link to={'/'} className="flex items-center gap-2 text-xl font-bold tracking-tight shrink-0">
                <img src={logo} alt="app-icon" className="w-8 h-8 object-contain" />
                <span>Post Pops</span>
            </Link>

       
            <div className="hidden md:block">
                <ul className={`flex gap-8 font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    <li><Link to={'/'}><span className="hover:text-blue-500 cursor-pointer transition">Home</span></Link></li>
                    <li><Link to={'/messages'}><span className="hover:text-blue-500 cursor-pointer transition">Messages</span></Link></li>
                    <li><Link to={'/setting'}><span className="hover:text-blue-500 cursor-pointer transition">Setting</span></Link></li>
                </ul>
            </div>


            <div className="flex items-center gap-6">

                <button 
                    onClick={onOpenPostForm}
                    className="
                    bg-blue-600 hover:bg-blue-700 
                    text-white text-xs font-black uppercase tracking-[0.2em] 
                    px-5 py-2 rounded-full 
                    shadow-[0_0_15px_rgba(37,99,235,0.4)] 
                    hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] 
                    transition-all duration-300 transform hover:scale-105
                    active:scale-95
                ">
                    Create
                </button>

                <div className="flex items-center gap-4 border-l pl-6 border-gray-700 relative">
                    {/* Notification Bell */}
                    <div className="relative">
                        <button
                            onClick={handleBellClick}
                            className={`p-2 rounded-lg transition-all relative ${darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                            title="Notifications"
                        >
                            <Bell className="h-5 w-5" />
                            {hasNewNotifications && (
                                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full animate-pulse"></span>
                            )}
                        </button>
                        {showNotifications && (
                            <Notification onClose={() => setShowNotifications(false)} />
                        )}
                    </div>

                    {/* Theme Toggle */}
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className={`p-2 rounded-lg transition-all ${darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                        title="Toggle Theme"
                    >
                        {darkMode ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                        )}
                    </button>

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        className={`p-2 rounded-lg transition-all ${darkMode ? 'bg-gray-800 text-red-400 hover:bg-gray-700 hover:text-red-300' : 'bg-gray-100 text-red-500 hover:bg-red-50 hover:text-red-600'
                            }`}
                        title="Logout"
                    >
                        <LogOut className="h-5 w-5" />
                    </button>

                    {/* Profile */}
                    <Link to={'/profile'}>
                        <div className="relative group">
                            <img
                                src={logo}
                                alt="Profile-Pfp"
                                loading="lazy"
                                className={`w-9 h-9 rounded-full border-2 transition-all group-hover:scale-105 ${darkMode ? 'border-gray-700' : 'border-gray-200'
                                    }`}
                            />
                        </div>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default memo(Navbar);
</file>

<file path="Frontend/app/src/Components/Notification.jsx">
import { useState, useEffect } from 'react';
import { getDetailedNotifications, deleteNotification, acceptFollowRequest, rejectFollowRequest } from '../Services/notification.services';
import { X, Bell, Heart, MessageCircle, UserPlus, CheckCircle, UserCheck, UserX } from 'lucide-react';

const Notification = ({ onClose }) => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);

    useEffect(() => {
        const fetchNotifications = async () => {
            const userStr = localStorage.getItem('user');
            if (!userStr) return;
            const user = JSON.parse(userStr);
            
            const response = await getDetailedNotifications(user._id);
            if (response.message === true) {
                setNotifications(response.notification);
            }
            setLoading(false);
        };

        fetchNotifications();
    }, []);

    const handleDelete = async (id) => {
        setActionLoading(id);
        const response = await deleteNotification(id);
        if (response.message.includes('successfully') || response.message === 'Success') {
            setNotifications(notifications.filter(n => n._id !== id));
        }
        setActionLoading(null);
    };

    const handleAccept = async (notif) => {
        const userStr = localStorage.getItem('user');
        if (!userStr) return;
        const currentUser = JSON.parse(userStr);
        
        setActionLoading(notif._id);
        const response = await acceptFollowRequest(notif.sender._id, currentUser._id);
        if (response.message === 'Request Accepted') {
            setNotifications(notifications.filter(n => n._id !== notif._id));
        }
        setActionLoading(null);
    };

    const handleReject = async (notif) => {
        const userStr = localStorage.getItem('user');
        if (!userStr) return;
        const currentUser = JSON.parse(userStr);
        
        setActionLoading(notif._id);
        const response = await rejectFollowRequest(notif.sender._id, currentUser._id);
        if (response.message.includes('Successfully')) {
            setNotifications(notifications.filter(n => n._id !== notif._id));
        }
        setActionLoading(null);
    };

    const getIcon = (type) => {
        switch (type) {
            case 'Like': return <Heart className="w-5 h-5 text-red-500 fill-red-500" />;
            case 'Comment': return <MessageCircle className="w-5 h-5 text-blue-500" />;
            case 'Follow_Request': return <UserPlus className="w-5 h-5 text-indigo-500" />;
            case 'Follow': return <UserPlus className="w-5 h-5 text-green-500" />;
            case 'Accept_Request': return <CheckCircle className="w-5 h-5 text-green-600" />;
            default: return <Bell className="w-5 h-5 text-gray-500" />;
        }
    };

    const getMessage = (notif) => {
        const username = notif.sender?.username || 'Someone';
        switch (notif.notifyType) {
            case 'Like': return <span><b>{username}</b> liked your post</span>;
            case 'Comment': return <span><b>{username}</b> commented on your post</span>;
            case 'Follow_Request': return <span><b>{username}</b> wants to follow you</span>;
            case 'Follow': return <span><b>{username}</b> started following you</span>;
            case 'Accept_Request': return <span><b>{username}</b> accepted your follow request</span>;
            default: return <span>New notification from <b>{username}</b></span>;
        }
    };

    return (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <h3 className="font-bold text-gray-800">Notifications</h3>
                <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
                    <X className="w-4 h-4 text-gray-500" />
                </button>
            </div>

            <div className="max-h-96 overflow-y-auto">
                {loading ? (
                    <div className="p-10 flex flex-col items-center justify-center text-gray-400">
                        <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                        <p className="text-sm">Loading...</p>
                    </div>
                ) : notifications.length > 0 ? (
                    notifications.map((notif) => (
                        <div key={notif._id} className="p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors group relative">
                            <div className="flex gap-3 items-start">
                                <div className="mt-1 flex-shrink-0">
                                    {getIcon(notif.notifyType)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-gray-700 leading-snug break-words">
                                        {getMessage(notif)}
                                    </p>
                                    
                                    {notif.notifyType === 'Follow_Request' ? (
                                        <div className="flex gap-2 mt-3">
                                            <button 
                                                disabled={actionLoading === notif._id}
                                                onClick={() => handleAccept(notif)}
                                                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold py-1.5 rounded-md transition-all flex items-center justify-center gap-1 disabled:opacity-50"
                                            >
                                                {actionLoading === notif._id ? <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <UserCheck className="w-3 h-3" />}
                                                Accept
                                            </button>
                                            <button 
                                                disabled={actionLoading === notif._id}
                                                onClick={() => handleReject(notif)}
                                                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[11px] font-bold py-1.5 rounded-md transition-all flex items-center justify-center gap-1 disabled:opacity-50"
                                            >
                                                {actionLoading === notif._id ? <div className="w-3 h-3 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" /> : <UserX className="w-3 h-3" />}
                                                Reject
                                            </button>
                                        </div>
                                    ) : (
                                        <span className="text-[10px] text-gray-400 mt-1 block uppercase tracking-wider font-medium">
                                            {new Date(notif.createdAt).toLocaleDateString()}
                                        </span>
                                    )}
                                </div>
                                
                                {notif.notifyType !== 'Follow_Request' && (
                                    <button 
                                        disabled={actionLoading === notif._id}
                                        onClick={() => handleDelete(notif._id)}
                                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-50 hover:text-red-500 rounded-md transition-all text-gray-300"
                                    >
                                        {actionLoading === notif._id ? <div className="w-3 h-3 border-2 border-red-500 border-t-transparent rounded-full animate-spin" /> : <X className="w-3.5 h-3.5" />}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="p-10 flex flex-col items-center justify-center text-gray-400">
                        <Bell className="w-10 h-10 mb-2 opacity-20" />
                        <p className="text-sm font-medium">No new notifications</p>
                    </div>
                )}
            </div>
            
            <div className="p-3 bg-gray-50 border-t border-gray-100 text-center">
                <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
                    View All Activity
                </button>
            </div>
        </div>
    );
};

export default Notification;
</file>

<file path="Frontend/app/src/Components/Post.jsx">
import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import Like from './Like';
import CommentButton from './CommentButton';
import CommentArea from './CommentArea';
import { MoreHorizontal } from 'lucide-react';
import PostMenu from './PostMenu';
import PostForm from './PostForm';
import { deletePostApi } from '../Services/post.services';

const Post = ({ post }) => {
    const [openComments, setOpenComment] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const toggleCommentArea = () => {
        setOpenComment(prev => !prev);
    };

    const handleDelete = async () => {
        setMenuOpen(false);
        const confirmDelete = window.confirm("Are you sure you want to delete this post?");
        if (!confirmDelete) return;

        try {
            const responseData = await deletePostApi(post?._id, currentUserId);
            if (responseData.response && responseData.response.status === 200) {
                window.location.reload();
            } else {
                console.error("Failed to delete post", responseData);
            }
        } catch (error) {
            console.error("Error deleting post:", error);
        }
    };

    // Handle date formatting
    const postDate = post?.createdAt ? new Date(post.createdAt).toLocaleDateString() : "Just now";
    const imageUrl = post?.imageUrl 
        ? `http://localhost:8000/uploads${post.imageUrl.startsWith('/') ? '' : '/'}${post.imageUrl.replace(/\\/g, '/')}` 
        : "/default-post.png";
    const profilePicUrl = post?.profilePicPathUrl 
        ? `http://localhost:8000/${post.profilePicPathUrl.replace(/\\/g, '/')}` 
        : "/default-avatar.png";

    const userStr = localStorage.getItem('user');
    const currentUser = userStr ? JSON.parse(userStr) : null;
    const currentUserId = currentUser?._id || currentUser?.id;

    const isLiked = Array.isArray(post?.likes) && currentUserId ? post.likes.includes(currentUserId) : false;
    const likeCount = Array.isArray(post?.likes) ? post.likes.length : 0;

    return (
        <div className="w-full my-3 max-w-xl mx-auto bg-white rounded-2xl shadow-md border border-gray-200">
            <div className="flex items-center justify-between p-5 pb-0 relative">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gray-300 overflow-hidden flex-shrink-0">
                        <img
                            src={profilePicUrl}
                            alt="user"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        {post?.userId === currentUserId ? (
                            <h3 className="font-semibold text-gray-900">{post?.username || "Unknown User"}</h3>
                        ) : (
                            <Link to={`/profile/${post?.userId}`}>
                                <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition cursor-pointer">
                                    {post?.username || "Unknown User"}
                                </h3>
                            </Link>
                        )}
                        <p className="text-sm text-gray-500">Posted {postDate}</p>
                    </div>
                </div>

                {/* 3 Dots Menu */}
                {post?.userId === currentUserId && (
                    <div className="relative">
                        <button 
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition"
                        >
                            <MoreHorizontal className="w-5 h-5" />
                        </button>
                        {menuOpen && (
                            <PostMenu 
                                onEdit={() => { setMenuOpen(false); setIsEditing(true); }}
                                onDelete={handleDelete}
                            />
                        )}
                    </div>
                )}
            </div>
            <div className="rounded-xl overflow-hidden bg-gray-100 mx-5 my-4">
                <img
                    src={imageUrl}
                    alt="post content"
                    className="w-full max-h-[500px] object-contain"
                />
            </div>
            <div className="px-5 mb-2">
                {post?.title && <h4 className="font-bold text-gray-900 text-lg">{post.title}</h4>}
                <p className="text-gray-700 text-sm leading-6 mt-1">
                    {post?.description || "No description provided."}
                </p>
            </div>
            <div className="flex items-center gap-6 border-t border-gray-200 mt-4 px-5 py-3">
                <Like 
                    likeCount={likeCount} 
                    isLiked={isLiked} 
                    postId={post?._id} 
                    userId={currentUserId} 
                />
                <CommentButton
                    isOpen={openComments}
                    onToggle={toggleCommentArea}
                />
            </div>
            {openComments && (
                <CommentArea postId={post?._id} onClose={() => setOpenComment(false)} />
            )}

            {isEditing && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="max-w-xl w-full">
                        <PostForm 
                            mode="update" 
                            initialData={post} 
                            onClose={() => {
                                setIsEditing(false);
                                window.location.reload(); 
                            }} 
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default memo(Post);
</file>

<file path="Frontend/app/src/Components/PostForm.jsx">
import { memo, useState, useRef } from 'react';
import { createPostRequest } from '../Services/post.services';

import { updatePostApi } from '../Services/post.services';

const PostForm = ({ onClose, initialData = null, mode = "create" }) => {
    const [title, setTitle] = useState(initialData?.title || '');
    const [description, setDescription] = useState(initialData?.description || '');
    const [imagePreview, setImagePreview] = useState(
        initialData?.imageUrl 
            ? `http://localhost:8000/uploads${initialData.imageUrl.startsWith('/') ? '' : '/'}${initialData.imageUrl.replace(/\\/g, '/')}` 
            : null
    );
    const [imageFile, setImageFile] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const fileInputRef = useRef(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        } else {
            setImageFile(null);
            setImagePreview(null);
        }
    };

    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const userStr = localStorage.getItem('user');
            if (!userStr) {
                console.error("User not found in local storage");
                return;
            }
            
            const user = JSON.parse(userStr);
            const userId = user._id || user.id;

            const formData = new FormData();
            formData.append('title', title);
            formData.append('description', description);
            if (imageFile) {
                formData.append('image', imageFile);
            }

            setIsSubmitting(true);
            let responseData;
            
            if (mode === 'create') {
                responseData = await createPostRequest(userId, formData);
            } else {
                responseData = await updatePostApi(initialData._id, formData);
            }
            
            const { result, response } = responseData;
            
            if (response && response.status >= 200 && response.status < 300) {
                console.log(`Post ${mode}d successfully:`, result);
                if (onClose) onClose();
            } else {
                console.error(`Failed to ${mode} post:`, result);
            }
        } catch (error) {
            console.error("Error creating post:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        // Add cancel logic here, like clearing the form or closing the modal
        setTitle('');
        setDescription('');
        setImageFile(null);
        setImagePreview(null);
        if (onClose) onClose();
    };

    return (
        <div className="w-full bg-white rounded-xl shadow-2xl p-5">
            <h2 className="text-xl font-bold mb-4 text-gray-800">{mode === 'create' ? 'Create a New Post' : 'Update Post'}</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input 
                        type="text" 
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-900"
                        placeholder="Enter post title"
                        required
                    />
                </div>
                
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea 
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px] text-sm text-gray-900"
                        placeholder="What's on your mind?"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                    <div 
                        onClick={handleImageClick}
                        className="border-2 border-dashed border-gray-300 rounded-md p-3 text-center cursor-pointer hover:bg-gray-50 transition"
                    >
                        {imagePreview ? (
                            <img src={imagePreview} alt="Preview" className="max-h-40 mx-auto object-contain rounded" />
                        ) : (
                            <div className="text-gray-500 py-6 text-sm">
                                <span className="block text-2xl mb-1">+</span>
                                <div>Click to upload an image</div>
                            </div>
                        )}
                        <input 
                            type="file" 
                            ref={fileInputRef}
                            onChange={handleImageChange}
                            accept="image/*"
                            className="hidden"
                        />
                    </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                    <button 
                        type="button" 
                        onClick={handleCancel}
                        className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:opacity-50"
                    >
                        {isSubmitting ? (mode === 'create' ? 'Posting...' : 'Updating...') : (mode === 'create' ? 'Post' : 'Update')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default memo(PostForm);
</file>

<file path="Frontend/app/src/Components/PostMenu.jsx">
import { memo } from 'react';
import { Pencil, Trash2 } from 'lucide-react';

const PostMenu = ({ onEdit, onDelete }) => {
    return (
        <div className="absolute top-10 right-0 mt-2 w-40 bg-white rounded-xl shadow-lg border border-gray-100 z-10 overflow-hidden">
            <button
                onClick={onEdit}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition"
            >
                <Pencil className="w-4 h-4 text-gray-500" />
                Update Post
            </button>
            <button
                onClick={onDelete}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition border-t border-gray-100"
            >
                <Trash2 className="w-4 h-4 text-red-500" />
                Delete Post
            </button>
        </div>
    );
};

export default memo(PostMenu);
</file>

<file path="Frontend/app/src/Components/ProfileInfo.jsx">
import { memo, useState, useEffect } from 'react';
import { Pencil } from 'lucide-react';
import { sendFollowRequest } from '../Services/follow.services';

const ProfileInfo = ({ user, onEditProfile, isOwnProfile = true }) => {
    // Local state for follow status to provide immediate feedback
    const [requestStatus, setRequestStatus] = useState(user?.requestStatus || 'Follow');
    
    // Update local state if the user prop changes
    useEffect(() => {
        if (user?.requestStatus) {
            setRequestStatus(user.requestStatus);
        }
    }, [user?.requestStatus]);

    // Default image if missing or broken
    const defaultImage = "https://via.placeholder.com/150";

    // Construct the absolute URL if it exists
    const profilePicUrl = user?.profilePicPathUrl
        ? user.profilePicPathUrl.startsWith('http')
            ? user.profilePicPathUrl
            : `http://localhost:8000/uploads${user.profilePicPathUrl.startsWith('/') ? '' : '/'}${user.profilePicPathUrl.replace(/\\/g, '/')}`
        : defaultImage;

    const handleFollowClick = async () => {
        const loggedInUserStr = localStorage.getItem('user');
        const loggedInUser = loggedInUserStr ? JSON.parse(loggedInUserStr) : null;

        if (!user?._id || !loggedInUser?._id) return;

        try {
            const resData = await sendFollowRequest(user._id, loggedInUser._id);
            if (resData.response && resData.response.status >= 200 && resData.response.status < 300) {
                const msg = resData.result.message;
                
                let newStatus = 'Follow';
                if (msg.includes('Successfully followed') || msg.includes('Accepted')) {
                    newStatus = 'Accepted';
                } else if (msg.includes('sent') || msg.includes('Requested')) {
                    newStatus = 'Requested';
                } else {
                    newStatus = 'Follow';
                }
                
                setRequestStatus(newStatus);
            }
        } catch (error) {
            console.error("Follow action failed:", error);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 max-w-xl mx-auto w-full my-4">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">

                {/* Profile Image */}
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-gray-100 flex-shrink-0 border-4 border-gray-50 shadow-sm relative group">
                    <img
                        src={profilePicUrl}
                        alt={`${user?.username || 'User'}'s profile`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = defaultImage;
                        }}
                    />
                </div>

                {/* Profile Details */}
                <div className="flex-1 text-center sm:text-left w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">{user?.name || user?.username || 'User'}</h2>
                            <p className="text-sm text-gray-500 font-medium">@{user?.username || 'username'}</p>
                        </div>

                        {/* Only show Edit button on own profile */}
                        {isOwnProfile && onEditProfile && (
                            <button
                                onClick={onEditProfile}
                                className="inline-flex items-center justify-center gap-2 px-5 py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-xl transition shadow-sm"
                            >
                                <Pencil className="w-4 h-4" />
                                Edit Profile
                            </button>
                        )}

                        {/* Follow Button for other users */}
                        {!isOwnProfile && (
                            <button
                                onClick={handleFollowClick}
                                className={`inline-flex items-center justify-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition shadow-sm
                                    ${requestStatus === 'Accepted' 
                                        ? 'bg-gray-100 text-gray-800 hover:bg-gray-200' 
                                        : requestStatus === 'Requested'
                                            ? 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                                            : 'bg-blue-600 text-white hover:bg-blue-700'
                                    }`}
                            >
                                {requestStatus === 'Accepted' ? 'Following' : 
                                 requestStatus === 'Requested' ? 'Requested' : 'Follow'}
                            </button>
                        )}
                    </div>

                    <div className="mt-4 bg-gray-50 rounded-xl p-4 border border-gray-100">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">About Me</h3>
                        <p className="text-gray-700 text-sm leading-relaxed">
                            {user?.bio || "This user hasn't written a bio yet."}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default memo(ProfileInfo);
</file>

<file path="Frontend/app/src/Components/ProfilePost.jsx">
import { memo } from 'react';
import { Heart, MessageCircle } from 'lucide-react';

const ProfilePost = ({ post, darkMode }) => {
    // Backend uses 'imageUrl' and serves it under /uploads
    const postImageUrl = post?.imageUrl 
        ? `http://localhost:8000/uploads${post.imageUrl.startsWith('/') ? '' : '/'}${post.imageUrl.replace(/\\/g, '/')}` 
        : "/default-post.png";

    return (
        <div className="relative aspect-square group cursor-pointer overflow-hidden rounded-lg bg-gray-100">
            <img 
                src={postImageUrl} 
                alt={post?.title || 'Post'} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/default-post.png";
                }}
            />
            
            {/* Overlay on Hover */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white font-bold">
                <div className="flex items-center gap-2">
                    <Heart className="w-6 h-6 fill-white" />
                    <span>{post?.likes?.length || 0}</span>
                </div>
                <div className="flex items-center gap-2">
                    <MessageCircle className="w-6 h-6 fill-white" />
                    <span>{post?.comments?.length || 0}</span>
                </div>
            </div>
        </div>
    );
};

export default memo(ProfilePost);
</file>

<file path="Frontend/app/src/Components/Suggestion.jsx">
import { memo, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getSuggestionsRequest } from '../Services/suggestions.services';

const DEFAULT_AVATAR = 'https://ui-avatars.com/api/?background=6366f1&color=fff&bold=true&name=';

const Suggestion = ({ darkMode }) => {
    const [suggestions, setSuggestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [fetched, setFetched] = useState(false);

    const fetchSuggestions = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const userStr = localStorage.getItem('user');
            const user = userStr ? JSON.parse(userStr) : null;
            if (!user?._id) {
                setError('User not found. Please log in.');
                setLoading(false);
                return;
            }
            const { result, response } = await getSuggestionsRequest(user._id);
            if (response?.status === 200 && result?.suggestions) {
                setSuggestions(result.suggestions);
                setCurrentIndex(0);
                setFetched(true);
            } else {
                setError('Could not load suggestions.');
            }
        } catch (err) {
            setError('Something went wrong.');
        } finally {
            setLoading(false);
        }
    }, []);

    const handleUp = useCallback(async () => {
        if (!fetched) {
            await fetchSuggestions();
            return;
        }
        if (suggestions.length === 0) return;
        setCurrentIndex((prev) =>
            prev === 0 ? suggestions.length - 1 : prev - 1
        );
    }, [fetched, fetchSuggestions, suggestions.length]);

    const handleDown = useCallback(async () => {
        if (!fetched) {
            await fetchSuggestions();
            return;
        }
        if (suggestions.length === 0) return;
        setCurrentIndex((prev) =>
            prev === suggestions.length - 1 ? 0 : prev + 1
        );
    }, [fetched, fetchSuggestions, suggestions.length]);

    const currentUser = suggestions[currentIndex] ?? null;

    return (
        <div
            className={`rounded-2xl p-4 shadow-lg border transition-colors duration-300 ${
                darkMode
                    ? 'bg-gray-900 border-gray-700 text-white'
                    : 'bg-white border-gray-100 text-gray-800'
            }`}
            style={{ minWidth: '220px', maxWidth: '280px' }}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-bold uppercase tracking-widest ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                    Suggestions
                </span>
                {/* Arrow Controls */}
                <div className="flex flex-col gap-1">
                    <button
                        id="suggestion-up-btn"
                        onClick={handleUp}
                        disabled={loading}
                        title="Previous suggestion"
                        className={`w-7 h-7 flex items-center justify-center rounded-lg transition-all duration-200
                            ${darkMode
                                ? 'bg-gray-800 hover:bg-indigo-600 text-gray-300 hover:text-white'
                                : 'bg-gray-100 hover:bg-indigo-100 text-gray-500 hover:text-indigo-600'
                            }
                            disabled:opacity-40 disabled:cursor-not-allowed`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                    </button>
                    <button
                        id="suggestion-down-btn"
                        onClick={handleDown}
                        disabled={loading}
                        title="Next suggestion"
                        className={`w-7 h-7 flex items-center justify-center rounded-lg transition-all duration-200
                            ${darkMode
                                ? 'bg-gray-800 hover:bg-indigo-600 text-gray-300 hover:text-white'
                                : 'bg-gray-100 hover:bg-indigo-100 text-gray-500 hover:text-indigo-600'
                            }
                            disabled:opacity-40 disabled:cursor-not-allowed`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="min-h-[90px] flex items-center justify-center">
                {loading && (
                    <div className="flex flex-col items-center gap-2">
                        <div className={`w-8 h-8 rounded-full border-2 border-t-transparent animate-spin ${darkMode ? 'border-indigo-400' : 'border-indigo-500'}`} />
                        <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Loading…</span>
                    </div>
                )}

                {!loading && error && (
                    <p className="text-xs text-red-400 text-center">{error}</p>
                )}

                {!loading && !error && !fetched && (
                    <p className={`text-xs text-center ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        Press <span className="font-bold">▲ ▼</span> to load suggestions
                    </p>
                )}

                {!loading && !error && fetched && suggestions.length === 0 && (
                    <p className={`text-xs text-center ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        No suggestions found 🎉
                    </p>
                )}

                {!loading && !error && fetched && currentUser && (
                    <div className="flex items-center gap-3 w-full animate-fadeIn">
                        {/* Clickable: Avatar + User Info → navigate to their profile */}
                        <Link
                            to={`/profile/${currentUser._id}`}
                            className="flex items-center gap-3 flex-1 min-w-0 group"
                        >
                            {/* Avatar */}
                            <div className="relative shrink-0">
                                <img
                                    src={
                                        currentUser.profilePicPathUrl
                                            ? currentUser.profilePicPathUrl.startsWith('http')
                                                ? currentUser.profilePicPathUrl
                                                : `http://localhost:8000/uploads${currentUser.profilePicPathUrl.startsWith('/') ? '' : '/'}${currentUser.profilePicPathUrl.replace(/\\/g, '/')}`
                                            : `${DEFAULT_AVATAR}${encodeURIComponent(currentUser.username ?? 'U')}`
                                    }
                                    alt={currentUser.username}
                                    className={`w-12 h-12 rounded-full object-cover border-2 group-hover:scale-105 transition-transform ${darkMode ? 'border-indigo-500' : 'border-indigo-300'}`}
                                />
                                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-white rounded-full" />
                            </div>

                            {/* User Info */}
                            <div className="flex-1 min-w-0">
                                <p className={`font-semibold text-sm truncate group-hover:text-indigo-500 transition-colors ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                    {currentUser.username ?? 'Unknown'}
                                </p>
                                <p className={`text-xs truncate ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {currentUser.fullName ?? currentUser.name ?? 'New user'}
                                </p>
                            </div>
                        </Link>

                        {/* Follow Button */}
                        <button
                            id={`follow-btn-${currentUser._id}`}
                            className="shrink-0 text-xs font-bold px-3 py-1 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow transition-all duration-200 hover:scale-105 active:scale-95"
                        >
                            Follow
                        </button>
                    </div>
                )}
            </div>

            {/* Counter */}
            {fetched && suggestions.length > 0 && !loading && (
                <div className="mt-3 flex justify-center">
                    <span className={`text-xs ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>
                        {currentIndex + 1} / {suggestions.length}
                    </span>
                </div>
            )}
        </div>
    );
};

export default memo(Suggestion);
</file>

<file path="Frontend/app/src/context/auth.context.jsx">
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
</file>

<file path="Frontend/app/src/index.css">
@import "tailwindcss";

/* Custom Scrollbar for the Chat Area */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #374151; /* gray-700 */
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #4b5563; /* gray-600 */
}
</file>

<file path="Frontend/app/src/Layouts/RootLayout.jsx">
import { Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '../Components/Navbar';
import PostForm from '../Components/PostForm';
import { initSocket, disconnectSocket } from '../socket';

const RootLayout = () => {
    const [darkMode, setDarkMode] = useState(true);
    const [isPostFormOpen, setIsPostFormOpen] = useState(false);

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        const user = userStr ? JSON.parse(userStr) : null;
        if (user?._id) {
            initSocket(user._id);
        }

        return () => {
            disconnectSocket();
        };
    }, []);

    return (

        <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'
            }`}>

            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} onOpenPostForm={() => setIsPostFormOpen(true)} />

            <main>
                {/* The context prop allows child routes to access the darkMode state */}
                <Outlet context={[darkMode]} />
            </main>

            {isPostFormOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4">
                    <div className="w-full max-w-md animate-in fade-in zoom-in duration-200">
                        <PostForm onClose={() => setIsPostFormOpen(false)} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default RootLayout;
</file>

<file path="Frontend/app/src/main.jsx">
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/auth.context.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <AuthProvider>
    <App />
  </AuthProvider>
  // </StrictMode>,
)
</file>

<file path="Frontend/app/src/Pages/Home.jsx">
import { memo, useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import Post from '../Components/Post';
import Suggestion from '../Components/Suggestion';
import { loadAllPosts } from '../Services/post.services';
import { getSocket } from '../socket';

const Home = () => {
    const [darkMode] = useOutletContext();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const socket = getSocket();
        if (!socket) return;

        const handleNewPost = (data) => {
            console.log('[Socket] New post received:', data.post);
            setPosts((prevPosts) => [data.post, ...prevPosts]);
        };

        socket.on('post-upload', handleNewPost);

        return () => {
            socket.off('post-upload', handleNewPost);
        };
    }, []);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const userStr = localStorage.getItem('user');
                if (!userStr) {
                    setLoading(false);
                    return;
                }
                const user = JSON.parse(userStr);
                const userId = user._id || user.id;

                const responseData = await loadAllPosts(userId);
                const { result, response } = responseData;

                if (response && response.status >= 200 && response.status < 300) {
                    setPosts(result.postsWithComments || []);
                } else {
                    console.error("Failed to fetch posts:", result);
                }
            } catch (error) {
                console.error("Error loading posts:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return (
        <div className="flex gap-6 px-4 py-6 max-w-6xl mx-auto">

            {/* ── Left Sidebar: Suggestions ── */}
            <aside className="hidden lg:block w-72 shrink-0">
                <div className="sticky top-20">
                    <Suggestion darkMode={darkMode} />
                </div>
            </aside>

            {/* ── Main Feed ── */}
            <main className="flex-1 min-w-0">
                {loading ? (
                    <div className={`text-center mt-10 text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        Loading posts…
                    </div>
                ) : posts.length > 0 ? (
                    posts.map((post) => (
                        <Post key={post._id} post={post} />
                    ))
                ) : (
                    <div className={`text-center mt-10 text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        No posts found.
                    </div>
                )}
            </main>

        </div>
    );
};

export default memo(Home);
</file>

<file path="Frontend/app/src/Pages/Login.jsx">
import { memo } from 'react';
import LoginForm from '../Components/LoginForm'

const Login = () => {
    return (
        <div>
            <LoginForm />
        </div>
    );
};

export default memo(Login);
</file>

<file path="Frontend/app/src/Pages/Messages.jsx">
import { memo, useEffect, useState } from 'react';
import ChatUserList from '../Components/ChatUserList';
import ChatArea from '../Components/ChatArea';
import { loadUserChatList } from '../Services/message.services';


const Messages = () => {
  const [chatArea, setChatArea] = useState(false);
  const [chatUser, setChatUser] = useState({
    id: '',
    username: ''
  });
  const [loading, setLoading] = useState(true);
  const [chatList, setChatList] = useState([]);
  useEffect(() => {
    const fetchUserList = async () => {
      try {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
          setLoading(false);
          return;
        }
        const user = JSON.parse(userStr);
        const userId = user._id || user.id;

        const responseData = await loadUserChatList(userId)
        const { result, response } = responseData;

        if (response && response.status >= 200 && response.status < 300) {
          console.log("User lis for chat is ", result);
          setChatList(result.following || []);
        }
        else {
          console.log("Failed to fetch Post: ", result);
        }
      } catch (error) {
        console.log("Error loading Post: ", error);
      }
      finally {
        setLoading(false);
      }
    };

    fetchUserList();
  }, [])

  return (
    <div className='flex '>
      <ChatUserList users={chatList} enableChatArea={setChatArea} selectChatUser={setChatUser} />
      <div className='w-screen'>
        {
          chatArea && chatUser ? <ChatArea user={chatUser} /> : ''
        }
      </div>
    </div>
  );
};

export default memo(Messages);
</file>

<file path="Frontend/app/src/Pages/Profile.jsx">
import { memo, useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import ProfileInfo from '../Components/ProfileInfo';
import EditProfileForm from '../Components/EditProfileForm';
import ProfilePost from '../Components/ProfilePost';
import { loadPostsByUserId } from '../Services/post.services';
import { sendFollowRequest } from '../Services/follow.services';

const Profile = () => {
    const { userId } = useParams();                     // undefined on /profile (own)
    const [darkMode] = useOutletContext();
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    // Memoize loggedInUser to avoid new object references on every render
    const loggedInUser = useMemo(() => {
        const str = localStorage.getItem('user');
        return str ? JSON.parse(str) : null;
    }, []);

    const isOwnProfile = !userId || userId === loggedInUser?._id;

    const loadData = useCallback(async () => {
        // Prevent loading if we already have the right user data (optional optimization)
        // if (user && (isOwnProfile ? user._id === loggedInUser?._id : user._id === userId)) return;

        setLoading(true);
        try {
            let targetUser = null;
            if (isOwnProfile) {
                if (loggedInUser) targetUser = loggedInUser;
            } else {
                const tokenStr = localStorage.getItem('token');
                const token = tokenStr ? JSON.parse(tokenStr) : null;

                const res = await fetch(
                    `http://localhost:8000/user/profile/${userId}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                const data = await res.json();

                if (res.ok && data.message === 'Success') {
                    targetUser = {
                        _id: userId,
                        username: data.username,
                        bio: data.bio,
                        profilePicPathUrl: data.img,
                        accountStatus: data.accountStatus,
                        requestStatus: data.requestStatus,
                    };
                }
            }

            setUser(targetUser);

            const targetId = targetUser?._id || targetUser?.id || userId;
            if (targetUser && (isOwnProfile || targetUser.accountStatus === 'public' || targetUser.requestStatus === 'Accepted')) {
                const postResponse = await loadPostsByUserId(targetId);
                if (postResponse.response?.status === 200 && postResponse.result?.message === 'Success') {
                    setPosts(postResponse.result.postsWithComments || []);
                } else {
                    setPosts([]);
                }
            } else {
                setPosts([]);
            }
        } catch (err) {
            console.error('Error loading profile:', err);
        } finally {
            setLoading(false);
        }
    }, [userId, isOwnProfile, loggedInUser]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleFollow = async () => {
        if (!user || !loggedInUser) return;
        
        try {
            const resData = await sendFollowRequest(user._id, loggedInUser._id);
            if (resData.response && resData.response.status >= 200 && resData.response.status < 300) {
                const msg = resData.result.message;
                
                let newStatus = 'Follow';
                if (msg.includes('Successfully followed') || msg.includes('Accepted')) {
                    newStatus = 'Accepted';
                } else if (msg.includes('sent')) {
                    newStatus = 'Requested';
                } else {
                    newStatus = 'Follow';
                }

                setUser(prev => ({ ...prev, requestStatus: newStatus }));
                
                if (newStatus === 'Accepted' || (user.accountStatus === 'public')) {
                    loadData();
                }
            }
        } catch (error) {
            console.error("Follow action failed:", error);
        }
    };


    const toggleEdit = () => setIsEditing(!isEditing);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[300px]">
                <div className="w-10 h-10 rounded-full border-4 border-t-transparent border-indigo-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <ProfileInfo
                user={user}
                onEditProfile={isOwnProfile ? toggleEdit : null}
                isOwnProfile={isOwnProfile}
                onFollow={handleFollow}
            />


            {/* Posts Section */}
            <div className="mt-10 border-t border-gray-200 pt-8">
                <div className="flex items-center justify-center gap-2 mb-8 uppercase tracking-widest text-xs font-bold text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    Posts
                </div>

                {(!isOwnProfile && user?.accountStatus === 'private' && user?.requestStatus !== 'Accepted') ? (
                    <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">This Account is Private</h3>
                        <p className="text-gray-500 text-sm mt-1">Follow this account to see their photos and videos.</p>
                    </div>
                ) : posts.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 sm:gap-4">
                        {posts.map((post) => (
                            <ProfilePost key={post._id} post={post} darkMode={darkMode} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 text-gray-400">
                        <div className="w-16 h-16 border-2 border-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <p className="text-lg font-medium">No Posts Yet</p>
                    </div>
                )}
            </div>

            {isEditing && isOwnProfile && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <EditProfileForm
                        user={user}
                        onClose={() => setIsEditing(false)}
                        onUpdate={(updatedUser) => {
                            setUser(updatedUser);
                            localStorage.setItem('user', JSON.stringify(updatedUser));
                            setIsEditing(false);
                        }}
                    />
                </div>
            )}
        </div>
    );
};

export default memo(Profile);
</file>

<file path="Frontend/app/src/Pages/Setting.jsx">
import { memo } from 'react';
import AccountStatus from '../Components/AccountStatus';

const Setting = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>
      
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Account Privacy</h2>
          <AccountStatus />
        </section>
        
        {/* You can add more settings sections here in the future */}
      </div>
    </div>
  );
};

export default memo(Setting);
</file>

<file path="Frontend/app/src/Pages/Signup.jsx">
import { memo } from 'react';
import CreateAccount from '../Components/CreateAccountForm'

const Signup = () => {
    return (
        <div>
            <CreateAccount />
        </div>
    );
};

export default memo(Signup);
</file>

<file path="Frontend/app/src/Routes/app.routes.jsx">
import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '../Layouts/RootLayout'
import Home from '../Pages/Home'
import Profile from '../Pages/Profile'
import Messages from '../Pages/Messages'
import Setting from '../Pages/Setting'
import Login from '../Pages/Login'
import Signup from '../Pages/Signup'
import ProtectedRoute from './ProtectedRoute'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <ProtectedRoute />,
        children: [
            {
                path: '/',
                element: <RootLayout />,
                children: [
            { index: true, element: <Home /> },
            { path: 'profile', element: <Profile /> },
            { path: 'profile/:userId', element: <Profile /> },
            { path: 'messages', element: <Messages /> },
                    { path: 'setting', element: <Setting /> }
                ]
            }
        ]
    },
    {
        path: '/',
        children: [
            { path: 'login', element: < Login /> },
            { path: 'signup', element: < Signup /> }
        ]
    }
])
</file>

<file path="Frontend/app/src/Routes/ProtectedRoute.jsx">
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/auth.context';

const ProtectedRoute = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
</file>

<file path="Frontend/app/src/Services/auth.services.js">
import axios from 'axios'

export const signupRequest = async (data) => {
    try {
        const response = await axios.post(
            'http://localhost:8000/auth/signup',
            data,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data)
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request)
            return {
                result: error.request.data,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message)
            return {
                result: error.message,
                response: error
            };
        }
    }
}

export const signinRequest = async (data) => {
    try {
        const response = await axios.post(
            'http://localhost:8000/auth/login',
            data,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data)
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request)
            return {
                result: error.request.data,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message)
            return {
                result: error.message,
                response: error
            };
        }
    }
}
</file>

<file path="Frontend/app/src/Services/Follow.services.js">
import axios from 'axios';

export const sendFollowRequest = async (userId, currentUserId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;

        const response = await axios.post(
            `http://localhost:8000/request/follow/${userId}`,
            { userId: currentUserId },
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        } else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        } else {
            console.log("Error is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};
</file>

<file path="Frontend/app/src/Services/message.services.js">
import axios from "axios";

export const loadUserChatList = async (userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;

        const response = await axios.get(
            `http://localhost:8000/message/chat/list?userId=${userId}`,
            {
                headers: {
                    "authorization": `Bearer ${token}`
                }
            }

        );

        return {
            result: response.data,
            response: response
        };

    } catch (error) {
        if (error.response) {
            console.log("Error in Message List Response is ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            }
        }
        else if (error.request) {
            console.log("Error in Message Request is :", error.request);
            return {
                result: error.request,
                response: error.request
            }
        }
        else {
            console.log("Error is ", error.message);
            return {
                result: error.message,
                response: error
            }
        }
    }
}

export const sendMessage = async (data) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        const response = await axios.post(
            `http://localhost:8000/message/send`,
            data,
            {
                headers: {
                    "Content-Type": "application/json",
                    "authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };

    } catch (error) {
        if (error.response) {
            console.log("Error in Message List Response is ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            }
        }
        else if (error.request) {
            console.log("Error in Message Request is :", error.request);
            return {
                result: error.request,
                response: error.request
            }
        }
        else {
            console.log("Error is ", error.message);
            return {
                result: error.message,
                response: error
            }
        }
    }
}

export const loadMessages = async (senderId, receiverId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;

        const response = await axios.get(
            `http://localhost:8000/message/load?senderId=${senderId}&receiverId=${receiverId}`,
            {
                headers: {
                    "authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };

    } catch (error) {
        if (error.response) {
            console.log("Error in Load Messages Response is ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            }
        }
        else if (error.request) {
            console.log("Error in Load Messages Request is :", error.request);
            return {
                result: error.request,
                response: error.request
            }
        }
        else {
            console.log("Error is ", error.message);
            return {
                result: error.message,
                response: error
            }
        }
    }
}
</file>

<file path="Frontend/app/src/Services/notification.services.js">
import axios from 'axios';

const BASE_URL = 'http://localhost:8000';

const getAuthHeaders = () => {
    const tokenStr = localStorage.getItem('token');
    const token = tokenStr ? JSON.parse(tokenStr) : null;
    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
    };
};

export const checkNotifications = async (userId) => {
    try {
        const response = await axios.get(`${BASE_URL}/notification/${userId}`, {
            headers: getAuthHeaders()
        });
        return response.data; // { message: true/false }
    } catch (error) {
        console.error("Error checking notifications:", error);
        return { message: false };
    }
};

export const getDetailedNotifications = async (userId) => {
    try {
        const response = await axios.get(`${BASE_URL}/notification/details/${userId}`, {
            headers: getAuthHeaders()
        });
        return response.data; // { message: true, notification: [...] }
    } catch (error) {
        console.error("Error fetching detailed notifications:", error);
        return { message: 'Failed' };
    }
};

export const deleteNotification = async (notificationId) => {
    try {
        const response = await axios.delete(`${BASE_URL}/notification/delete`, {
            headers: getAuthHeaders(),
            data: { notificationId }
        });
        return response.data;
    } catch (error) {
        console.error("Error deleting notification:", error);
        return { message: 'Failed' };
    }
};

export const acceptFollowRequest = async (sender, receiver) => {
    try {
        const response = await axios.put(`${BASE_URL}/request/accept`, 
            { sender, receiver },
            { headers: getAuthHeaders() }
        );
        return response.data;
    } catch (error) {
        console.error("Error accepting follow request:", error);
        return { message: 'Failed' };
    }
};

export const rejectFollowRequest = async (sender, receiver) => {
    try {
        const response = await axios.put(`${BASE_URL}/request/reject`, 
            { sender, receiver },
            { headers: getAuthHeaders() }
        );
        return response.data;
    } catch (error) {
        console.error("Error rejecting follow request:", error);
        return { message: 'Failed' };
    }
};
</file>

<file path="Frontend/app/src/Services/post.services.js">
import axios from 'axios';

export const createPostRequest = async (userId, data) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.post(
            `http://localhost:8000/post/${userId}`,
            data,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const loadAllPosts = async (userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.get(
            `http://localhost:8000/post/allposts?userId=${userId}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        console.log("Response from API:", response);

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const postLike = async (postId, userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.post(
            `http://localhost:8000/post/likes`,
            { postId, userId },
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const postComment = async (userId, postId, commentText) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.post(
            `http://localhost:8000/post/user/comment/${userId}`,
            { postId, commentText },
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );
        console.log("Response from API:", response);
        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const loadPostComment = async (postId, userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.get(
            `http://localhost:8000/post/comments/${postId}?userId=${userId}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const deletePostApi = async (postId, userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.delete(
            "http://localhost:8000/post/delete",
            {
                headers: {
                    "authorization": `Bearer ${token}`
                },
                data: { postId, userId }
            }
        );

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};


export const updatePostApi = async (postId, data) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.put(
            `http://localhost:8000/post/edit/${postId}`,
            data,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                    "authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};

export const loadPostsByUserId = async (userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;
        
        const response = await axios.get(
            `http://localhost:8000/user/posts/${userId}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        }
        else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        }
        else {
            console.log("Error in request is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};
</file>

<file path="Frontend/app/src/Services/setting.services.js">
import axios from 'axios';

const BASE_URL = 'http://localhost:8000';

export const updateAccountStatus = async (userId, status) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;

        const response = await axios.patch(
            `${BASE_URL}/user/accountStatus/${userId}`,
            { status },
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            }
        );

        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        } else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: { message: "No response from server" },
                response: error.request
            };
        } else {
            console.log("Error in message is : ", error.message);
            return {
                result: { message: error.message },
                response: error
            };
        }
    }
};
</file>

<file path="Frontend/app/src/Services/suggestions.services.js">
import axios from 'axios';

export const getSuggestionsRequest = async (userId) => {
    try {
        const tokenStr = localStorage.getItem('token');
        const token = tokenStr ? JSON.parse(tokenStr) : null;

        const response = await axios.get(
            `http://localhost:8000/user/suggestions/${userId}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );
        console.log(response.data)
        return {
            result: response.data,
            response: response
        };
    } catch (error) {
        if (error.response) {
            console.log("Error in response is : ", error.response.data);
            return {
                result: error.response.data,
                response: error.response
            };
        } else if (error.request) {
            console.log("Error in request is : ", error.request);
            return {
                result: error.request,
                response: error.request
            };
        } else {
            console.log("Error is : ", error.message);
            return {
                result: error.message,
                response: error
            };
        }
    }
};
</file>

<file path="Frontend/app/src/socket.js">
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:8000';

let socket;

export const initSocket = (userId) => {
    if (socket) return socket;

    socket = io(SOCKET_URL);

    socket.on('connect', () => {
        console.log('%c[Socket] Connected to server', 'color: green; font-weight: bold');
        console.log('Socket ID:', socket.id);

        if (userId) {
            socket.emit('register', userId);
            console.log(`[Socket] Registered user: ${userId}`);
        }
    });

    socket.on('disconnect', () => {
        console.log('%c[Socket] Disconnected from server', 'color: red; font-weight: bold');
    });

    socket.on('connect_error', (error) => {
        console.error('[Socket] Connection error:', error);
    });

    return socket;
};

export const getSocket = () => {
    if (!socket) {

        const userStr = localStorage.getItem('user');
        const user = userStr ? JSON.parse(userStr) : null;
        if (user?._id) {
            return initSocket(user._id);
        }
    }
    return socket;
};

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = null;
        console.log('[Socket] Manually disconnected');
    }
};
</file>

<file path="Frontend/app/src/utils/auth.js">
export const saveUserToLocalStorage = (result) => {
    localStorage.setItem('user', JSON.stringify(result.user))
    localStorage.setItem('token', JSON.stringify(result.token))
}
</file>

<file path="Frontend/app/vite.config.js">
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
})
</file>

<file path="package.json">
{
  "name": "my-app",
  "version": "1.0.0",
  "scripts": {
    "frontend": "cd frontend/app && npm run dev",
    "backend": "cd backend && nodemon server.js",
    "dev": "concurrently \"npm run frontend\" \"npm run backend\""
  },
  "dependencies": {
    "axios": "^1.15.2",
    "concurrently": "^9.2.1"
  }
}
</file>

</files>
