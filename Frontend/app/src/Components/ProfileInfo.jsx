import { memo, useState, useEffect } from 'react';
import { Pencil, User } from 'lucide-react';
import { sendFollowRequest } from '../Services/follow.services';
import { getProfileImageUrl } from '../utils/imageUtils.js';

const ProfileInfo = ({ user: propUser, onEditProfile, isOwnProfile = true, darkMode = false }) => {
    // Always prefer fresh data from localStorage for the current logged-in user (as requested)
    const loggedInUserStr = localStorage.getItem('user');
    const loggedInUser = loggedInUserStr ? JSON.parse(loggedInUserStr) : null;
    const user = (isOwnProfile && loggedInUser) ? loggedInUser : propUser;

    // Local state for follow status to provide immediate feedback
    const [requestStatus, setRequestStatus] = useState(user?.requestStatus || 'Follow');
    
    // Update local state if the user prop changes
    useEffect(() => {
        if (user?.requestStatus) {
            setRequestStatus(user.requestStatus);
        }
    }, [user?.requestStatus]);

    // Use the shared helper which handles legacy full paths + relative + null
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

                {/* Profile Image - with proper User icon fallback (no white bg placeholder) */}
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

                        {/* Only show Edit button on own profile */}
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

                    <div className={`mt-4 rounded-xl p-4 border ${darkMode ? 'bg-[#1A1A1A] border-[#262626]' : 'bg-gray-50 border-gray-100'}`}>
                        <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-400'}`}>About Me</h3>
                        <p className={`text-sm leading-relaxed ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-700'}`}>
                            {user?.bio || "This user hasn't written a bio yet."}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default memo(ProfileInfo);
