import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import Like from './Like';
import CommentButton from './CommentButton';
import CommentArea from './CommentArea';
import { MoreHorizontal, User, ChevronLeft, ChevronRight } from 'lucide-react';
import PostMenu from './PostMenu';
import PostForm from './PostForm';
import { deletePostApi } from '../Services/post.services';
import { getProfileImageUrl } from '../utils/imageUtils.js';

const Post = ({ post, darkMode = false }) => {
    const [openComments, setOpenComment] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    // Always read current logged-in user from localStorage (fresh on every render)
    const userStr = localStorage.getItem('user');
    const currentUser = userStr ? JSON.parse(userStr) : null;
    const currentUserId = currentUser?._id || currentUser?.id;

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

    // Legacy fallback image (kept for compatibility, main media now uses slider)
    const imageUrl = (post?.images && post.images.length > 0) 
        ? `http://localhost:8000/uploads${post.images[0].startsWith('/') ? '' : '/'}${post.images[0].replace(/\\\\/g, '/')}` 
        : (post?.imageUrl 
            ? `http://localhost:8000/uploads${post.imageUrl.startsWith('/') ? '' : '/'}${post.imageUrl.replace(/\\\\/g, '/')}` 
            : "/default-post.png");

    // Profile pic for the post author
    let profilePicUrl = getProfileImageUrl(post?.profilePicPathUrl);

    // For the current logged-in user's own posts, always prefer the latest profile pic from localStorage
    // (so your new profile picture shows immediately on your own posts)
    if (post?.userId === currentUserId && currentUser?.profilePicPathUrl) {
        profilePicUrl = getProfileImageUrl(currentUser.profilePicPathUrl);
    }

    const isLiked = Array.isArray(post?.likes) && currentUserId ? post.likes.includes(currentUserId) : false;
    const likeCount = Array.isArray(post?.likes) ? post.likes.length : 0;

    // === Slider Logic: Combine all images + video into one navigable array ===
    const mediaItems = [];

    if (post?.images && post.images.length > 0) {
      post.images.forEach(img => {
        const url = `http://localhost:8000/uploads${img.startsWith('/') ? '' : '/'}${img.replace(/\\\\/g, '/')}`;
        mediaItems.push({ type: 'image', url });
      });
    }

    if (post?.videoUrl) {
      const url = `http://localhost:8000/uploads${post.videoUrl.startsWith('/') ? '' : '/'}${post.videoUrl.replace(/\\\\/g, '/')}`;
      mediaItems.push({ type: 'video', url });
    }

    const [currentIndex, setCurrentIndex] = useState(0);

    const goToPrevious = () => {
      const isFirstSlide = currentIndex === 0;
      const newIndex = isFirstSlide ? mediaItems.length - 1 : currentIndex - 1;
      setCurrentIndex(newIndex);
    };

    const goToNext = () => {
      const isLastSlide = currentIndex === mediaItems.length - 1;
      const newIndex = isLastSlide ? 0 : currentIndex + 1;
      setCurrentIndex(newIndex);
    };

    const currentMedia = mediaItems[currentIndex];

    return (
        <div className={`w-full my-3 max-w-xl mx-auto rounded-2xl border transition-colors duration-300 ${
            darkMode 
                ? 'bg-black border-[#262626]' 
                : 'bg-white shadow-md border-gray-200'
        }`}>
            <div className="flex items-center justify-between p-5 pb-0 relative">
                <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center ${darkMode ? 'bg-[#262626]' : 'bg-gray-300'}`}>
                        {profilePicUrl ? (
                            <img
                                src={profilePicUrl}
                                alt="user"
                                className="w-full h-full object-cover"
                                onError={(e) => { e.target.style.display = 'none'; }}
                            />
                        ) : null}
                        {!profilePicUrl && <User className={`w-6 h-6 ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-500'}`} />}
                    </div>
                    <div>
                        {post?.userId === currentUserId ? (
                            <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                {post?.username || "Unknown User"}
                            </h3>
                        ) : (
                            <Link to={`/profile/${post?.userId}`}>
                                <h3 className={`font-semibold hover:text-blue-600 transition cursor-pointer ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                    {post?.username || "Unknown User"}
                                </h3>
                            </Link>
                        )}
                        <p className={`text-sm ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-500'}`}>Posted {postDate}</p>
                    </div>
                </div>

                {/* 3 Dots Menu */}
                {post?.userId === currentUserId && (
                    <div className="relative">
                        <button 
                            onClick={() => setMenuOpen(!menuOpen)}
                            className={`p-2 rounded-full transition ${darkMode ? 'text-[#A8A8A8] hover:bg-[#262626]' : 'text-gray-500 hover:bg-gray-100'}`}
                        >
                            <MoreHorizontal className="w-5 h-5" />
                        </button>
                        {menuOpen && (
                            <PostMenu 
                                onEdit={() => { setMenuOpen(false); setIsEditing(true); }}
                                onDelete={handleDelete}
                                darkMode={darkMode}
                            />
                        )}
                    </div>
                )}
            </div>
            <div className={`rounded-xl overflow-hidden mx-5 my-4 relative ${darkMode ? 'bg-[#121212]' : 'bg-gray-100'}`}>
                {/* Fixed square container — post card height stays consistent, tall images are cropped to fit */}
                <div className="relative w-full aspect-square overflow-hidden">
                    {/* Current Slide */}
                    {currentMedia ? (
                        currentMedia.type === 'video' ? (
                            <video 
                                src={currentMedia.url}
                                controls 
                                className="w-full h-full object-contain bg-black"
                            />
                        ) : (
                            <img
                                src={currentMedia.url}
                                alt="post content"
                                className="w-full h-full object-cover"
                            />
                        )
                    ) : (
                        <img
                            src={imageUrl}
                            alt="post content"
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>

                {/* Slider Arrows - only show if more than 1 item */}
                {mediaItems.length > 1 && (
                    <>
                        <button
                            onClick={goToPrevious}
                            className={`absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition-all ${
                                darkMode 
                                    ? 'bg-black/60 hover:bg-black/80 text-white' 
                                    : 'bg-white/80 hover:bg-white text-gray-800'
                            } shadow-sm z-10`}
                            aria-label="Previous media"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={goToNext}
                            className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition-all ${
                                darkMode 
                                    ? 'bg-black/60 hover:bg-black/80 text-white' 
                                    : 'bg-white/80 hover:bg-white text-gray-800'
                            } shadow-sm z-10`}
                            aria-label="Next media"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </>
                )}

                {/* Dot Indicators */}
                {mediaItems.length > 1 && (
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                        {mediaItems.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-1.5 h-1.5 rounded-full transition-all ${
                                    index === currentIndex 
                                        ? (darkMode ? 'bg-white' : 'bg-gray-800') 
                                        : (darkMode ? 'bg-white/40' : 'bg-gray-400')
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                )}
            </div>
            <div className="px-5 mb-2">
                {post?.title && <h4 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>{post.title}</h4>}
                <p className={`text-sm leading-6 mt-1 ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-700'}`}>
                    {post?.description || "No description provided."}
                </p>
            </div>
            <div className={`flex items-center gap-6 border-t mt-4 px-5 py-3 ${darkMode ? 'border-[#262626]' : 'border-gray-200'}`}>
                <Like 
                    likeCount={likeCount} 
                    isLiked={isLiked} 
                    postId={post?._id} 
                    userId={currentUserId} 
                    darkMode={darkMode}
                />
                <CommentButton
                    isOpen={openComments}
                    onToggle={toggleCommentArea}
                    darkMode={darkMode}
                />
            </div>
            {openComments && (
                <CommentArea postId={post?._id} onClose={() => setOpenComment(false)} darkMode={darkMode} />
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
