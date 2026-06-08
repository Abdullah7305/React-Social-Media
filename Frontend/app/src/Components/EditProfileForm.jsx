import { memo, useState, useRef } from 'react';
import { Camera, X, User } from 'lucide-react';
import { updateProfile } from '../Services/profile.services';
import { getProfileImageUrl } from '../utils/imageUtils.js';

const EditProfileForm = ({ user: propUser, onClose, onUpdate, darkMode = false }) => {
    // Always prefer the freshest data from localStorage on load (as requested)
    const loggedInUserStr = localStorage.getItem('user');
    const loggedInUser = loggedInUserStr ? JSON.parse(loggedInUserStr) : null;
    const currentUser = loggedInUser || propUser;

    const [bio, setBio] = useState(currentUser?.bio || '');
    const [imagePreview, setImagePreview] = useState(() => {
        const url = getProfileImageUrl(currentUser?.profilePicPathUrl);
        return url || '';
    });
    const [imageFile, setImageFile] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const fileInputRef = useRef(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Client side validation: image only, 5MB
            if (!file.type.startsWith('image/')) {
                alert('Only image files are allowed for profile picture.');
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                alert('Profile picture must be under 5MB.');
                return;
            }
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);  // data URL for instant preview
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const formData = new FormData();
            formData.append('userId', currentUser?._id || currentUser?.id);
            formData.append('bio', bio);

            if (imageFile) {
                formData.append('image', imageFile);
            }

            const { result, response } = await updateProfile(currentUser?._id || currentUser?.id, formData);

            if (response?.status === 200) {
                // Build updated user object - backend always returns current pic path
                const updatedUser = {
                    ...currentUser,
                    bio: result.bio !== undefined ? result.bio : bio,
                    profilePicPathUrl: result.profilePicPath || currentUser?.profilePicPathUrl
                };

                // Update localStorage and parent
                onUpdate(updatedUser);
            } else {
                // fallback: at least update bio locally
                const updatedUser = { ...currentUser, bio };
                onUpdate(updatedUser);
                console.warn('Profile update response unexpected:', result);
            }
        } catch (err) {
            console.error('Profile update failed:', err);
            // fallback update bio
            const updatedUser = { ...user, bio };
            onUpdate(updatedUser);
            alert('Update failed to save image, but bio updated locally. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // For preview, if it's dataURL use directly, else use constructed (but we set data or constructed)
    const displayPreview = imagePreview;

    return (
        <div className={`rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-200 ${darkMode ? 'bg-[#262626] text-white border border-[#262626]' : 'bg-white text-gray-900 border border-gray-200'}`}>
            <div className={`flex items-center justify-between p-4 border-b ${darkMode ? 'bg-[#1A1A1A] border-[#262626]' : 'bg-gray-50 border-gray-200'}`}>
                <h2 className={`text-md font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Edit Profile</h2>
                <button onClick={onClose} className={`p-1 hover:bg-gray-200 dark:hover:bg-[#333] rounded-full transition`}>
                    <X className={`w-5 h-5 ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-500'}`} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-5">
                {/* Image Section */}
                <div className="flex flex-col items-center">
                    <div
                        className="relative group cursor-pointer"
                        onClick={() => fileInputRef.current.click()}
                    >
                        <div className={`w-20 h-20 rounded-full overflow-hidden border-4 shadow-md ${darkMode ? 'border-[#262626] bg-[#1A1A1A]' : 'border-white bg-gray-100'}`}>
                            {displayPreview ? (
                                <img
                                    src={displayPreview}
                                    alt="Profile Preview"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                    }}
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <User className={`w-10 h-10 ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-400'}`} />
                                </div>
                            )}
                        </div>
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera className="w-5 h-5 text-white" />
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            onChange={handleImageChange}
                            accept="image/*"
                        />
                    </div>
                    <p className={`text-[10px] font-bold mt-2 uppercase tracking-tight ${darkMode ? 'text-[#0095F6]' : 'text-blue-600'}`}>
                        Change Profile Photo
                    </p>
                </div>

                {/* Bio Section */}
                <div>
                    <label className={`block text-[10px] font-bold uppercase tracking-widest mb-1.5 ml-1 ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-400'}`}>Bio</label>
                    <textarea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className={`w-full px-4 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-blue-400 outline-none transition min-h-[80px] resize-none ${darkMode ? 'bg-[#1A1A1A] border-[#262626] text-white' : 'bg-gray-50 border-gray-100 text-gray-700'}`}
                        placeholder="Write something about yourself..."
                    />
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className={`flex-1 px-4 py-2 border rounded-xl text-xs font-bold hover:bg-gray-50 dark:hover:bg-[#333] transition ${darkMode ? 'border-[#262626] text-[#A8A8A8]' : 'border-gray-100 text-gray-500'}`}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`flex-1 px-4 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-black transition disabled:opacity-50 shadow-lg ${darkMode ? 'bg-[#0095F6] hover:bg-[#00376B]' : ''}`}
                    >
                        {isSubmitting ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default memo(EditProfileForm);
