import { memo, useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import ProfileInfo from '../Components/ProfileInfo';
import EditProfileForm from '../Components/EditProfileForm';
import ProfilePost from '../Components/ProfilePost';
import { loadPostsByUserId } from '../Services/post.services';
import { sendFollowRequest } from '../Services/follow.services';
import { useAuth } from '../context/auth.context';

const Profile = () => {
    const { userId } = useParams();                     // undefined on /profile (own)
    const [darkMode] = useOutletContext();
    const { user: authUser, updateUser } = useAuth();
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
                darkMode={darkMode}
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
                            updateUser(updatedUser);  // also updates auth context + localStorage
                            setIsEditing(false);
                        }}
                        darkMode={darkMode}
                    />
                </div>
            )}
        </div>
    );
};

export default memo(Profile);
