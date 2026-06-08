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