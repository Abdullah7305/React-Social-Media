import { memo, useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { postLike } from '../Services/post.services';
import { getSocket } from '../socket';

const Like = ({ likeCount, isLiked, postId, userId, darkMode = false }) => {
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
                <Heart className={`w-6 h-6 transition-all duration-300 ${islike ? 'fill-red-500 stroke-red-500 scale-110' : darkMode ? 'fill-transparent stroke-[#A8A8A8]' : 'fill-transparent stroke-gray-600'}`} />
            </button>

            <span className={`text-sm font-bold min-w-[1ch] ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-700'}`}>
                {currentLikeCount}
            </span>

        </div>
    );
};

export default memo(Like);
