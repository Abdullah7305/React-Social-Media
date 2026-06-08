import { memo } from 'react';
import { Heart, MessageCircle, Play } from 'lucide-react';
import { getImageUrl } from '../utils/imageUtils.js';

const ProfilePost = ({ post, darkMode }) => {
  // Support new multi-media structure (images array + videoUrl) + legacy imageUrl
  const firstImage = (post?.images && post.images.length > 0) ? post.images[0] : null;
  const legacyImage = post?.imageUrl || null;
  const video = post?.videoUrl || null;

  let thumbnailUrl = null;
  let isVideo = false;

  if (firstImage) {
    thumbnailUrl = getImageUrl(firstImage);
  } else if (legacyImage) {
    thumbnailUrl = getImageUrl(legacyImage);
  } else if (video) {
    thumbnailUrl = getImageUrl(video);
    isVideo = true;
  }

  // Handle likes count (backend may return array or number)
  const likeCount = Array.isArray(post?.likes) 
    ? post.likes.length 
    : (typeof post?.likes === 'number' ? post.likes : 0);

  const commentCount = Array.isArray(post?.comments) ? post.comments.length : 0;

  return (
    <div className="relative aspect-square group cursor-pointer overflow-hidden rounded-lg bg-gray-100 dark:bg-[#262626]">
      {thumbnailUrl ? (
        isVideo ? (
          <video 
            src={thumbnailUrl}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            muted
            playsInline
            preload="metadata"
          />
        ) : (
          <img 
            src={thumbnailUrl}
            alt={post?.title || 'Post'}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/default-post.png";
            }}
          />
        )
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-[#1A1A1A]">
          <div className="text-gray-400 dark:text-[#A8A8A8]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>
      )}
      
      {/* Video indicator */}
      {isVideo && (
        <div className="absolute top-2 right-2 bg-black/60 rounded-full p-1">
          <Play className="w-3 h-3 text-white" />
        </div>
      )}

      {/* Overlay on Hover */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white font-bold">
        <div className="flex items-center gap-2">
          <Heart className="w-6 h-6 fill-white" />
          <span>{likeCount}</span>
        </div>
        <div className="flex items-center gap-2">
          <MessageCircle className="w-6 h-6 fill-white" />
          <span>{commentCount}</span>
        </div>
      </div>
    </div>
  );
};

export default memo(ProfilePost);
