import { memo } from 'react';
import { User } from 'lucide-react';
import { getProfileImageUrl } from '../utils/imageUtils';

const CommentList = ({ comments }) => {
    return (
        <div>
            <div className="max-h-50 overflow-y-auto bg-white px-5 py-3 space-y-3">
                {comments && comments.length > 0 ? (
                    comments.map(comment => {
                        const profilePicUrl = getProfileImageUrl(comment?.userId?.profilePicPathUrl);
                            
                        return (
                            <div key={comment._id} className="flex gap-3 items-start">
                                <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-[#262626] shrink-0 overflow-hidden flex items-center justify-center">
                                    {profilePicUrl ? (
                                        <img
                                            src={profilePicUrl}
                                            alt="user"
                                            className="w-full h-full object-cover"
                                            onError={(e) => { e.target.style.display = 'none'; }}
                                        />
                                    ) : (
                                        <User className="w-4 h-4 text-gray-500 dark:text-[#A8A8A8]" />
                                    )}
                                </div>
                                <div className="bg-gray-100 dark:bg-[#1A1A1A] rounded-2xl px-4 py-2 w-full">
                                    <p className="text-xs font-semibold text-gray-800 dark:text-white mb-0.5">{comment?.userId?.username || 'Unknown'}</p>
                                    <p className="text-sm text-gray-600 dark:text-[#A8A8A8]">{comment.commentText}</p>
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
