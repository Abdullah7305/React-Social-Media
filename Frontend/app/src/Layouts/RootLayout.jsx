import { Outlet, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Sidebar from '../Components/Sidebar';
import PostForm from '../Components/PostForm';
import { initSocket, disconnectSocket } from '../socket';
import { Menu } from 'lucide-react';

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

    const closeMobileMenu = () => setMobileMenuOpen(false);
    const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);

    return (
        <div className={`min-h-screen flex transition-colors duration-300 ${darkMode ? 'bg-black text-white' : 'bg-[#FAFAFA] text-[#262626]'}`}>
            
            {/* Mobile/Tablet Top Header (Hidden on desktop `lg`) */}
            <div className={`lg:hidden fixed top-0 left-0 right-0 h-14 z-40 border-b flex items-center justify-between px-4 transition-colors duration-300 ${
                darkMode ? 'bg-black border-[#262626]' : 'bg-white border-[#DBDBDB]'
            }`}>
                <div className="flex items-center gap-3">
                    {/* Burger Button to Open Sidebar */}
                    <button 
                        onClick={toggleMobileMenu}
                        className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-[#1A1A1A] text-white' : 'hover:bg-gray-100 text-[#262626]'}`}
                        aria-label="Toggle navigation menu"
                    >
                        <Menu size={24} />
                    </button>
                    <span className="text-xl font-bold tracking-tight">Post Pops</span>
                </div>
                
                {/* Fast Action Create Button on Mobile Header */}
                <button 
                    onClick={() => setIsPostFormOpen(true)}
                    className="p-2 text-blue-500 font-bold text-lg"
                    aria-label="Create post"
                >
                    +
                </button>
            </div>

            {/* Fixed Sidebar Container on both Mobile & Desktop */}
            <div 
                className={`
                    fixed top-0 left-0 h-screen w-[245px] z-50 transition-transform duration-300 ease-in-out
                    ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
                    lg:translate-x-0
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

            {/* Backdrop Overlay for Mobile when Sidebar is open */}
            {mobileMenuOpen && (
                <div 
                    className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300" 
                    onClick={closeMobileMenu}
                />
            )}

            {/* Main Content Area (padding-left offsets the fixed sidebar on desktop `lg`) */}
            <div className="flex-1 min-w-0 transition-all duration-300 pt-14 lg:pt-0 lg:pl-[245px]">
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