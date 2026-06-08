import { Outlet, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Sidebar from '../Components/Sidebar';
import PostForm from '../Components/PostForm';
import { initSocket, disconnectSocket } from '../socket';
import { Menu, X } from 'lucide-react';

const RootLayout = () => {
    const [darkMode, setDarkMode] = useState(true);
    const [isPostFormOpen, setIsPostFormOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        const user = userStr ? JSON.parse(userStr) : null;

        if (!user || !token) {
            navigate('/login', { replace: true });
            return;
        }

        if (user?._id) {
            initSocket(user._id);
        }

        return () => {
            disconnectSocket();
        };
    }, [navigate]);

    // Close mobile menu on route change (simple way - can be improved with useLocation)
    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <div className={`min-h-screen flex transition-colors duration-300 ${darkMode ? 'bg-black text-white' : 'bg-[#FAFAFA] text-[#262626]'}`}>
            
            {/* Mobile Top Bar - only visible on small screens */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-black border-b border-[#262626] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="p-2 -ml-2 text-white"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    <span className="text-xl font-bold tracking-tight">Post Pops</span>
                </div>
                
                {/* Quick actions on mobile top bar */}
                <div className="flex items-center gap-2">
                    <button 
                        onClick={() => setIsPostFormOpen(true)}
                        className="p-2 text-white"
                        aria-label="Create post"
                    >
                        +
                    </button>
                </div>
            </div>

            {/* Instagram-style Left Sidebar */}
            <div 
                className={`
                    fixed lg:static top-0 left-0 h-screen z-[60] transition-transform duration-300 ease-in-out
                    ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                `}
            >
                <Sidebar 
                    darkMode={darkMode} 
                    setDarkMode={setDarkMode} 
                    onOpenPostForm={() => {
                        setIsPostFormOpen(true);
                        closeMobileMenu();
                    }}
                    onCloseMobileMenu={closeMobileMenu}
                    isMobileMenuOpen={mobileMenuOpen}
                />
            </div>

            {/* Backdrop for mobile menu */}
            {mobileMenuOpen && (
                <div 
                    className="lg:hidden fixed inset-0 bg-black/60 z-[55]" 
                    onClick={closeMobileMenu}
                />
            )}

            {/* Main Content Area */}
            <div className={`flex-1 transition-all duration-300 ${mobileMenuOpen ? 'lg:ml-[245px]' : 'lg:ml-[245px]'} pt-14 lg:pt-0`}>
                <main className="min-h-screen">
                    <Outlet context={[darkMode]} />
                </main>
            </div>

            {/* Create Post Modal */}
            {isPostFormOpen && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4">
                    <div className="w-full max-w-md animate-in fade-in zoom-in duration-200">
                        <PostForm onClose={() => setIsPostFormOpen(false)} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default RootLayout;
