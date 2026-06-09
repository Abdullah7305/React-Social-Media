import { memo, useState, useEffect } from 'react';
import logo from '../assets/balloon.png';
import { Link, useNavigate } from 'react-router-dom';
import { Home, MessageCircle, Bell, PlusSquare, Settings, User, LogOut, Moon, Sun, X } from 'lucide-react';
import { useAuth } from '../context/auth.context';
import Notification from './Notification';
import { checkNotifications } from '../Services/notification.services';
import { getSocket } from '../socket';
import { getProfileImageUrl } from '../utils/imageUtils.js';

const Sidebar = ({ darkMode, setDarkMode, onOpenPostForm, onCloseMobileMenu, isMobileMenuOpen }) => {
    const { logout, user: authUser } = useAuth();
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);
    const [hasNewNotifications, setHasNewNotifications] = useState(false);

    const user = authUser;
    const profilePicUrl = getProfileImageUrl(user?.profilePicPathUrl);

    // Initial check on load and subscription to live notifications via Socket.io
    useEffect(() => {
        if (!user?._id) return;

        // 1. Check REST API on load to see if a red dot should render initially
        const fetchInitialNotifications = async () => {
            try {
                const response = await checkNotifications(user._id);
                if (response && response.message === true) {
                    setHasNewNotifications(true);
                }
            } catch (e) {
                console.error("Error checking database notifications:", e);
            }
        };
        fetchInitialNotifications();

        // 2. Real-time notifications via Socket.io
        const socket = getSocket();
        if (socket) {
            const handleLiveNotification = (data) => {
                console.log("[Socket] Received live notification event:", data);
                setHasNewNotifications(true);
            };

            socket.on('follow-request', handleLiveNotification);
            socket.on('direct-follow', handleLiveNotification);
            socket.on('accept-request', handleLiveNotification);
            socket.on('post-comment', handleLiveNotification);
            socket.on('like-post', handleLiveNotification);

            return () => {
                socket.off('follow-request', handleLiveNotification);
                socket.off('direct-follow', handleLiveNotification);
                socket.off('accept-request', handleLiveNotification);
                socket.off('post-comment', handleLiveNotification);
                socket.off('like-post', handleLiveNotification);
            };
        }
    }, [user?._id]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        logout();
        
        try {
            const socket = getSocket();
            if (socket) {
                socket.disconnect();
            }
        } catch (e) {}
        
        navigate('/login', { replace: true });
    };

    const handleBellClick = () => {
        setShowNotifications(!showNotifications);
        if (!showNotifications) {
            setHasNewNotifications(false);
        }
    };

    const navItems = [
        { icon: Home, label: 'Home', to: '/' },
        { icon: MessageCircle, label: 'Messages', to: '/messages' },
        { icon: Settings, label: 'Settings', to: '/setting' },
    ];

    return (
        <div className={`h-screen w-[245px] flex flex-col border-r z-40 transition-colors duration-300 ${
            darkMode 
                ? 'bg-black border-[#262626] text-white' 
                : 'bg-white border-[#DBDBDB] text-[#262626]'
        }`}>
            {/* Logo & Close Action for Mobile View */}
            <div className="px-6 pt-8 pb-6 flex items-center justify-between shrink-0">
                <Link to={'/'} className="flex items-center gap-3" onClick={onCloseMobileMenu}>
                    <img src={logo} alt="logo" className="w-8 h-8 object-contain" />
                    <span className="text-2xl font-bold tracking-tight">Post Pops</span>
                </Link>
                
                {/* Close Button Inside Sidebar for Mobile */}
                <button
                    onClick={onCloseMobileMenu}
                    className={`lg:hidden p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-[#1A1A1A] text-white' : 'hover:bg-gray-100 text-[#262626]'}`}
                    aria-label="Close menu"
                >
                    <X className="w-6 h-6" />
                </button>
            </div>

            {/* Navigation Section */}
            <div className="flex-1 px-3 overflow-y-auto custom-scrollbar">
                <nav className="space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            to={item.to}
                            onClick={onCloseMobileMenu}
                            className={`flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all ${
                                darkMode ? 'hover:bg-[#1A1A1A]' : 'hover:bg-[#F2F2F2]'
                            }`}
                        >
                            <item.icon className="w-6 h-6" />
                            <span>{item.label}</span>
                        </Link>
                    ))}

                    {/* Notifications Button */}
                    <div className="relative">
                        <button
                            onClick={handleBellClick}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all ${
                                darkMode ? 'hover:bg-[#1A1A1A]' : 'hover:bg-[#F2F2F2]'
                            }`}
                        >
                            <div className="relative">
                                <Bell className="w-6 h-6" />
                                {hasNewNotifications && (
                                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                                )}
                            </div>
                            <span>Notifications</span>
                        </button>

                        {showNotifications && (
                            <div className="fixed left-[260px] top-[140px] z-[70]">
                                <Notification onClose={() => setShowNotifications(false)} />
                            </div>
                        )}
                    </div>

                    {/* Create Post Button */}
                    <button
                        onClick={onOpenPostForm}
                        className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all ${
                            darkMode ? 'hover:bg-[#1A1A1A]' : 'hover:bg-[#F2F2F2]'
                        }`}
                    >
                        <PlusSquare className="w-6 h-6" />
                        <span>Create</span>
                    </button>
                </nav>
            </div>

            {/* Bottom Actions Section */}
            <div className="px-3 pb-6 space-y-1 border-t border-[#DBDBDB] dark:border-[#262626] pt-4 shrink-0">
                {/* Theme Toggle Button */}
                <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all ${
                        darkMode ? 'hover:bg-[#1A1A1A]' : 'hover:bg-[#F2F2F2]'
                    }`}
                >
                    {darkMode ? (
                        <Sun className="w-6 h-6" />
                    ) : (
                        <Moon className="w-6 h-6" />
                    )}
                    <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </button>

                {/* Profile Link */}
                <Link
                    to={'/profile'}
                    onClick={onCloseMobileMenu}
                    className={`flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all ${
                        darkMode ? 'hover:bg-[#1A1A1A]' : 'hover:bg-[#F2F2F2]'
                    }`}
                >
                    <div className={`w-6 h-6 rounded-full overflow-hidden border flex items-center justify-center ${darkMode ? 'border-[#262626] bg-[#262626]' : 'border-[#DBDBDB] bg-gray-200'}`}>
                        {profilePicUrl ? (
                            <img 
                                src={profilePicUrl} 
                                alt="Profile" 
                                className="w-full h-full object-cover" 
                                onError={(e) => { e.target.style.display = 'none'; }}
                            />
                        ) : null}
                        {!profilePicUrl && <User className="w-4 h-4 text-gray-500 dark:text-[#A8A8A8]" />}
                    </div>
                    <span>Profile</span>
                </Link>

                {/* Log Out Button */}
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all"
                >
                    <LogOut className="w-6 h-6" />
                    <span>Log out</span>
                </button>
            </div>
        </div>
    );
};

export default memo(Sidebar);