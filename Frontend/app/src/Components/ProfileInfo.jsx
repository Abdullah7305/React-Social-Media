import { memo, useState, useEffect } from 'react';
import { Pencil, User, X } from 'lucide-react';
import { sendFollowRequest, getFollowData } from '../Services/Follow.services';
import { getProfileImageUrl } from '../utils/imageUtils.js';
import { Link } from 'react-router-dom';

const ProfileInfo = ({ user: propUser, onEditProfile, isOwnProfile = true, darkMode = false }) => {
    // Always prefer fresh data from localStorage for the current logged-in user
    const loggedInUserStr = localStorage.getItem('user');
    const loggedInUser = loggedInUserStr ? JSON.parse(loggedInUserStr) : null;
    const user = (isOwnProfile && loggedInUser) ? loggedInUser : propUser;

    // Local states
    const [requestStatus, setRequestStatus] = useState(user?.requestStatus || 'Follow');
    const [followData, setFollowData] = useState({ followers: [], following: [] });
    const [showModal, setShowModal] = useState(null); // 'followers' | 'following' | null

    // Determine if the visitor has permission to see followers/following list
    const canViewFollowDetails = isOwnProfile || user?.accountStatus === 'public' || requestStatus === 'Accepted';

    // Update follow action state if user prop changes
    useEffect(() => {
        if (user?.requestStatus) {
            setRequestStatus(user.requestStatus);
        }
    }, [user?.requestStatus]);

    // Fetch followers and following list when visited and permission is true
    useEffect(() => {
        const fetchDetails = async () => {
            const targetId = user?._id || user?.id;
            if (targetId && canViewFollowDetails) {
                const resData = await getFollowData(targetId);
                if (resData.response && resData.response.status === 200 && resData.result?.followNfollowing) {
                    setFollowData({
                        followers: resData.result.followNfollowing.followers || [],
                        following: resData.result.followNfollowing.following || []
                    });
                }
            } else {
                setFollowData({ followers: [], following: [] });
            }
        };
        fetchDetails();
    }, [user?._id, user?.id, requestStatus, canViewFollowDetails]);

    const profilePicUrl = getProfileImageUrl(user?.profilePicPathUrl);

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
        <div className={`rounded-2xl shadow-md border p-6 max-w-xl mx-auto w-full my-4 ${darkMode ? 'bg-[#262626] border-[#262626] text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">

                {/* Profile Image */}
                <div className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden flex-shrink-0 border-4 shadow-sm relative group ${darkMode ? 'border-[#262626] bg-[#1A1A1A]' : 'border-gray-50 bg-gray-100'}`}>
                    {profilePicUrl ? (
                        <img
                            src={profilePicUrl}
                            alt={`${user?.username || 'User'}'s profile`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.target.style.display = 'none';
                            }}
                        />
                    ) : null}
                    {!profilePicUrl && (
                        <div className="w-full h-full flex items-center justify-center">
                            <User className={`w-12 h-12 ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-400'}`} />
                        </div>
                    )}
                </div>

                {/* Profile Details */}
                <div className="flex-1 text-center sm:text-left w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                        <div>
                            <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{user?.name || user?.username || 'User'}</h2>
                            <p className={`text-sm font-medium ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-500'}`}>@{user?.username || 'username'}</p>
                        </div>

                        {/* Edit profile action button */}
                        {isOwnProfile && onEditProfile && (
                            <button
                                onClick={onEditProfile}
                                className={`inline-flex items-center justify-center gap-2 px-5 py-2 text-sm font-medium rounded-xl transition shadow-sm ${darkMode ? 'bg-[#0095F6] hover:bg-[#00376B] text-white' : 'bg-gray-900 hover:bg-gray-800 text-white'}`}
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
                                        ? (darkMode ? 'bg-[#262626] text-white hover:bg-[#333]' : 'bg-gray-100 text-gray-800 hover:bg-gray-200')
                                        : requestStatus === 'Requested'
                                            ? (darkMode ? 'bg-[#333] text-[#A8A8A8] hover:bg-[#444]' : 'bg-gray-200 text-gray-500 hover:bg-gray-300')
                                            : (darkMode ? 'bg-[#0095F6] text-white hover:bg-[#00376B]' : 'bg-blue-600 text-white hover:bg-blue-700')
                                    }`}
                            >
                                {requestStatus === 'Accepted' ? 'Following' : 
                                 requestStatus === 'Requested' ? 'Requested' : 'Follow'}
                            </button>
                        )}
                    </div>

                    {/* Followers & Following Counts (Hidden for private profiles if not following) */}
                    {canViewFollowDetails && (
                        <div className="flex gap-6 my-3 justify-center sm:justify-start">
                            <button 
                                onClick={() => followData.followers.length > 0 && setShowModal('followers')}
                                className="hover:opacity-75 transition focus:outline-none flex gap-1.5 items-center cursor-pointer"
                            >
                                <span className="font-bold">{followData.followers.length}</span>
                                <span className={`text-sm ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-500'}`}>followers</span>
                            </button>
                            <button 
                                onClick={() => followData.following.length > 0 && setShowModal('following')}
                                className="hover:opacity-75 transition focus:outline-none flex gap-1.5 items-center cursor-pointer"
                            >
                                <span className="font-bold">{followData.following.length}</span>
                                <span className={`text-sm ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-500'}`}>following</span>
                            </button>
                        </div>
                    )}

                    <div className={`mt-4 rounded-xl p-4 border ${darkMode ? 'bg-[#1A1A1A] border-[#262626]' : 'bg-gray-50 border-gray-100'}`}>
                        <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-400'}`}>About Me</h3>
                        <p className={`text-sm leading-relaxed ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-700'}`}>
                            {user?.bio || "This user hasn't written a bio yet."}
                        </p>
                    </div>
                </div>

            </div>

            {/* Followers / Following Details Pop-up Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className={`w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden transition-all border ${
                        darkMode ? 'bg-[#262626] border-[#262626] text-white' : 'bg-white border-gray-200 text-gray-900'
                    }`}>
                        {/* Modal Header */}
                        <div className={`flex items-center justify-between p-4 border-b ${
                            darkMode ? 'bg-[#1A1A1A] border-[#262626]' : 'bg-gray-50 border-gray-200'
                        }`}>
                            <h3 className="font-bold text-md capitalize">{showModal}</h3>
                            <button 
                                onClick={() => setShowModal(null)}
                                className={`p-1 hover:bg-gray-200 dark:hover:bg-[#333] rounded-full transition`}
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>
                        
                        {/* Users List */}
                        <div className="max-h-72 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                            {(showModal === 'followers' ? followData.followers : followData.following).map((item) => {
                                const pfpUrl = getProfileImageUrl(item.profilePicPathUrl);
                                return (
                                    <div key={item._id} className="flex items-center justify-between gap-3">
                                        <Link 
                                            to={`/profile/${item._id}`} 
                                            onClick={() => setShowModal(null)}
                                            className="flex items-center gap-3 hover:opacity-80 transition"
                                        >
                                            <div className={`w-10 h-10 rounded-full overflow-hidden flex items-center justify-center border shrink-0 ${
                                                darkMode ? 'border-[#333] bg-[#1A1A1A]' : 'border-gray-200 bg-gray-100'
                                            }`}>
                                                {pfpUrl ? (
                                                    <img src={pfpUrl} alt="" className="w-full h-full object-cover" />
                                                ) : (
                                                    <User className="w-5 h-5 text-gray-400" />
                                                )}
                                            </div>
                                            <div className="text-left overflow-hidden">
                                                <p className="font-semibold text-sm leading-tight truncate">{item.username}</p>
                                                <p className={`text-xs truncate ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-500'}`}>{item.name}</p>
                                            </div>
                                        </Link>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default memo(ProfileInfo);