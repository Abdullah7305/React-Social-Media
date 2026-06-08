import { memo, useState } from 'react';
import logo from '../assets/balloon.png';
import { Link, useNavigate } from 'react-router-dom';
import { Home, MessageCircle, Bell, PlusSquare, Settings, User, LogOut, Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/auth.context';
import Notification from './Notification';
import { checkNotifications } from '../Services/notification.services';
import { getSocket } from '../socket';
import { getProfileImageUrl } from '../utils/imageUtils.js';

const Sidebar = ({ darkMode, setDarkMode, onOpenPostForm }) => {
    const { logout, user: authUser } = useAuth();
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);
    const [hasNewNotifications, setHasNewNotifications] = useState(false);

    const handleLogout = () => {
        // Clear all auth data from browser storage
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        
        // Call context logout (also sets user to null)
        logout();
        
        // Disconnect socket if connected
        try {
            const socket = getSocket();
            if (socket) {
                socket.disconnect();
            }
        } catch (e) {}
        
        // Navigate to login and replace history so user can't go back
        navigate('/login', { replace: true });
    };

    // Use auth context user (kept in sync on profile updates)
    const user = authUser;

    // Profile picture logic with Lucide User fallback (uses shared util for legacy full paths + relative)
    const profilePicUrl = getProfileImageUrl(user?.profilePicPathUrl);

    // Check for new notifications (simplified)
    // In a real app this would be more robust
    const fetchInitialNotifications = async () => {
        if (!user) return;
        try {
            const response = await checkNotifications(user._id);
            if (response.message === true) {
                setHasNewNotifications(true);
            }
        } catch (e) {}
    };

    // Socket listeners for notifications (can be improved later)
    // For now we keep basic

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
        <div className={`fixed left-0 top-0 h-screen w-[245px] flex flex-col border-r z-40 transition-colors duration-300 ${
            darkMode 
                ? 'bg-black border-[#262626] text-white' 
                : 'bg-white border-[#DBDBDB] text-[#262626]'
        }`}>
            {/* Logo */}
            <div className="px-6 pt-8 pb-6">
                <Link to={'/'} className="flex items-center gap-3">
                    <img src={logo} alt="logo" className="w-8 h-8 object-contain" />
                    <span className="text-2xl font-bold tracking-tight">Post Pops</span>
                </Link>
            </div>

            {/* Navigation */}
            <div className="flex-1 px-3">
                <nav className="space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            to={item.to}
                            className={`flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all hover:bg-[#F2F2F2] dark:hover:bg-[#1A1A1A] ${
                                darkMode ? 'hover:bg-[#1A1A1A]' : 'hover:bg-[#F2F2F2]'
                            }`}
                        >
                            <item.icon className="w-6 h-6" />
                            <span>{item.label}</span>
                        </Link>
                    ))}

                    {/* Notifications */}
                    <div className="relative">
                        <button
                            onClick={handleBellClick}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all hover:bg-[#F2F2F2] dark:hover:bg-[#1A1A1A] ${
                                darkMode ? 'hover:bg-[#1A1A1A]' : 'hover:bg-[#F2F2F2]'
                            }`}
                        >
                            <div className="relative">
                                <Bell className="w-6 h-6" />
                                {hasNewNotifications && (
                                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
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

                    {/* Create */}
                    <button
                        onClick={onOpenPostForm}
                        className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all hover:bg-[#F2F2F2] dark:hover:bg-[#1A1A1A] ${
                            darkMode ? 'hover:bg-[#1A1A1A]' : 'hover:bg-[#F2F2F2]'
                        }`}
                    >
                        <PlusSquare className="w-6 h-6" />
                        <span>Create</span>
                    </button>
                </nav>
            </div>

            {/* Bottom section */}
            <div className="px-3 pb-6 space-y-1 border-t border-[#DBDBDB] dark:border-[#262626] pt-4">
                {/* Theme Toggle */}
                <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all hover:bg-[#F2F2F2] dark:hover:bg-[#1A1A1A] ${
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

                {/* Profile */}
                <Link
                    to={'/profile'}
                    className={`flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all hover:bg-[#F2F2F2] dark:hover:bg-[#1A1A1A] ${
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

                {/* Logout */}
                <button
                    onClick={handleLogout}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all`}
                >
                    <LogOut className="w-6 h-6" />
                    <span>Log out</span>
                </button>
            </div>
        </div>
    );
};

export default memo(Sidebar);
