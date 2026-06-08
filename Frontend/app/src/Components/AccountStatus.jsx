import { useState, useEffect } from 'react';
import { updateAccountStatus } from '../Services/setting.services';

const AccountStatus = () => {
    const [isPrivate, setIsPrivate] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            const user = JSON.parse(userStr);
            setIsPrivate(user.accountStatus === 'private');
        }
    }, []);

    const handleToggle = async () => {
        const userStr = localStorage.getItem('user');
        if (!userStr) return;

        const user = JSON.parse(userStr);
        const newStatus = !isPrivate ? 'private' : 'public';
        
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const responseData = await updateAccountStatus(user._id, newStatus);
            
            if (responseData.response && responseData.response.status === 200) {
                setIsPrivate(!isPrivate);
                
                // Update localStorage
                const updatedUser = { ...user, accountStatus: newStatus };
                localStorage.setItem('user', JSON.stringify(updatedUser));
                
                setMessage({ type: 'success', text: `Account is now ${newStatus}` });
            } else {
                setMessage({ type: 'error', text: responseData.result?.message || 'Failed to update status' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An error occurred' });
        } finally {
            setLoading(false);
            // Clear message after 3 seconds
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 max-w-md w-full">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">Private Account</h3>
                    <p className="text-sm text-gray-500 mt-1">
                        {isPrivate 
                            ? "Only people you approve can see your photos and videos." 
                            : "Anyone can see your photos and videos."}
                    </p>
                </div>
                
                <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={isPrivate}
                        onChange={handleToggle}
                        disabled={loading}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
            </div>

            {loading && (
                <div className="mt-4 flex items-center gap-2 text-sm text-blue-600">
                    <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    Updating...
                </div>
            )}

            {message.text && (
                <div className={`mt-4 p-3 rounded-lg text-sm ${
                    message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}>
                    {message.text}
                </div>
            )}
        </div>
    );
};

export default AccountStatus;
