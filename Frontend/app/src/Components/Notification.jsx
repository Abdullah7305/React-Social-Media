import { useState, useEffect } from 'react';
import { getDetailedNotifications, deleteNotification, acceptFollowRequest, rejectFollowRequest } from '../Services/notification.services';
import { X, Bell, Heart, MessageCircle, UserPlus, CheckCircle, UserCheck, UserX } from 'lucide-react';

const Notification = ({ onClose }) => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);

    useEffect(() => {
        const fetchNotifications = async () => {
            const userStr = localStorage.getItem('user');
            if (!userStr) return;
            const user = JSON.parse(userStr);
            
            const response = await getDetailedNotifications(user._id);
            if (response.message === true) {
                setNotifications(response.notification);
            }
            setLoading(false);
        };

        fetchNotifications();
    }, []);

    const handleDelete = async (id) => {
        setActionLoading(id);
        const response = await deleteNotification(id);
        if (response.message.includes('successfully') || response.message === 'Success') {
            setNotifications(notifications.filter(n => n._id !== id));
        }
        setActionLoading(null);
    };

    const handleAccept = async (notif) => {
        const userStr = localStorage.getItem('user');
        if (!userStr) return;
        const currentUser = JSON.parse(userStr);
        
        setActionLoading(notif._id);
        const response = await acceptFollowRequest(notif.sender._id, currentUser._id);
        if (response.message === 'Request Accepted') {
            setNotifications(notifications.filter(n => n._id !== notif._id));
        }
        setActionLoading(null);
    };

    const handleReject = async (notif) => {
        const userStr = localStorage.getItem('user');
        if (!userStr) return;
        const currentUser = JSON.parse(userStr);
        
        setActionLoading(notif._id);
        const response = await rejectFollowRequest(notif.sender._id, currentUser._id);
        if (response.message.includes('Successfully')) {
            setNotifications(notifications.filter(n => n._id !== notif._id));
        }
        setActionLoading(null);
    };

    const getIcon = (type) => {
        switch (type) {
            case 'Like': return <Heart className="w-5 h-5 text-red-500 fill-red-500" />;
            case 'Comment': return <MessageCircle className="w-5 h-5 text-blue-500" />;
            case 'Follow_Request': return <UserPlus className="w-5 h-5 text-indigo-500" />;
            case 'Follow': return <UserPlus className="w-5 h-5 text-green-500" />;
            case 'Accept_Request': return <CheckCircle className="w-5 h-5 text-green-600" />;
            default: return <Bell className="w-5 h-5 text-gray-500" />;
        }
    };

    const getMessage = (notif) => {
        const username = notif.sender?.username || 'Someone';
        switch (notif.notifyType) {
            case 'Like': return <span><b>{username}</b> liked your post</span>;
            case 'Comment': return <span><b>{username}</b> commented on your post</span>;
            case 'Follow_Request': return <span><b>{username}</b> wants to follow you</span>;
            case 'Follow': return <span><b>{username}</b> started following you</span>;
            case 'Accept_Request': return <span><b>{username}</b> accepted your follow request</span>;
            default: return <span>New notification from <b>{username}</b></span>;
        }
    };

    return (
        <div className="w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <h3 className="font-bold text-gray-800">Notifications</h3>
                <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
                    <X className="w-4 h-4 text-gray-500" />
                </button>
            </div>

            <div className="max-h-96 overflow-y-auto">
                {loading ? (
                    <div className="p-10 flex flex-col items-center justify-center text-gray-400">
                        <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                        <p className="text-sm">Loading...</p>
                    </div>
                ) : notifications.length > 0 ? (
                    notifications.map((notif) => (
                        <div key={notif._id} className="p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors group relative">
                            <div className="flex gap-3 items-start">
                                <div className="mt-1 flex-shrink-0">
                                    {getIcon(notif.notifyType)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-gray-700 leading-snug break-words">
                                        {getMessage(notif)}
                                    </p>
                                    
                                    {notif.notifyType === 'Follow_Request' ? (
                                        <div className="flex gap-2 mt-3">
                                            <button 
                                                disabled={actionLoading === notif._id}
                                                onClick={() => handleAccept(notif)}
                                                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold py-1.5 rounded-md transition-all flex items-center justify-center gap-1 disabled:opacity-50"
                                            >
                                                {actionLoading === notif._id ? <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <UserCheck className="w-3 h-3" />}
                                                Accept
                                            </button>
                                            <button 
                                                disabled={actionLoading === notif._id}
                                                onClick={() => handleReject(notif)}
                                                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[11px] font-bold py-1.5 rounded-md transition-all flex items-center justify-center gap-1 disabled:opacity-50"
                                            >
                                                {actionLoading === notif._id ? <div className="w-3 h-3 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" /> : <UserX className="w-3 h-3" />}
                                                Reject
                                            </button>
                                        </div>
                                    ) : (
                                        <span className="text-[10px] text-gray-400 mt-1 block uppercase tracking-wider font-medium">
                                            {new Date(notif.createdAt).toLocaleDateString()}
                                        </span>
                                    )}
                                </div>
                                
                                {notif.notifyType !== 'Follow_Request' && (
                                    <button 
                                        disabled={actionLoading === notif._id}
                                        onClick={() => handleDelete(notif._id)}
                                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-50 hover:text-red-500 rounded-md transition-all text-gray-300"
                                    >
                                        {actionLoading === notif._id ? <div className="w-3 h-3 border-2 border-red-500 border-t-transparent rounded-full animate-spin" /> : <X className="w-3.5 h-3.5" />}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="p-10 flex flex-col items-center justify-center text-gray-400">
                        <Bell className="w-10 h-10 mb-2 opacity-20" />
                        <p className="text-sm font-medium">No new notifications</p>
                    </div>
                )}
            </div>
            
            <div className="p-3 bg-gray-50 border-t border-gray-100 text-center">
                <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
                    View All Activity
                </button>
            </div>
        </div>
    );
};

export default Notification;
