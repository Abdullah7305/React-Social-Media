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