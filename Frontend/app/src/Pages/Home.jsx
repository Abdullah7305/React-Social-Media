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
        <div className={`flex justify-center px-4 py-6 min-h-screen transition-colors duration-300 ${darkMode ? 'bg-black' : 'bg-[#FAFAFA]'}`}>
            <div className="flex w-full max-w-[935px]">
                
                {/* ── Main Feed (centered layout dynamically sized for mobile screens) ── */}
                <main className="w-full max-w-[470px] flex-shrink-0 lg:w-[470px]">
                    
                    {/* Mobile/Tablet Suggestions (Visible only below `lg` break width) */}
                    <div className="lg:hidden mb-6 w-full">
                        <Suggestion darkMode={darkMode} />
                    </div>

                    {loading ? (
                        <div className={`text-center mt-10 text-sm ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-500'}`}>
                            Loading posts…
                        </div>
                    ) : posts.length > 0 ? (
                        posts.map((post) => (
                            <Post key={post._id} post={post} darkMode={darkMode} />
                        ))
                    ) : (
                        <div className={`text-center mt-10 text-sm ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-500'}`}>
                            No posts found.
                        </div>
                    )}
                </main>

                {/* ── Right Sidebar Suggestions (Visible on desktop `lg` devices) ── */}
                <aside className="hidden lg:block w-[320px] ml-auto">
                    <div className="sticky top-8 pr-2">
                        <Suggestion darkMode={darkMode} />
                    </div>
                </aside>

            </div>
        </div>
    );
};

export default memo(Home);