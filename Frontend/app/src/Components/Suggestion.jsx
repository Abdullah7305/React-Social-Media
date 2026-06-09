import { memo, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { User } from 'lucide-react';
import { getSuggestionsRequest } from '../Services/suggestions.services';

const DEFAULT_AVATAR = 'https://ui-avatars.com/api/?background=6366f1&color=fff&bold=true&name=';

const Suggestion = ({ darkMode }) => {
    const [suggestions, setSuggestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [fetched, setFetched] = useState(false);
    
    // Prevent repeated API requests once a dispatch has been initiated
    const [sentRequest, setSentRequest] = useState(false);

    const fetchSuggestions = useCallback(async () => {
        if (sentRequest) return; // Disallow subsequent triggers

        setSentRequest(true);
        setLoading(true);
        setError(null);
        try {
            const userStr = localStorage.getItem('user');
            const user = userStr ? JSON.parse(userStr) : null;
            if (!user?._id) {
                setError('User not found. Please log in.');
                setLoading(false);
                return;
            }
            const { result, response } = await getSuggestionsRequest(user._id);
            if (response?.status === 200 && result?.suggestions) {
                setSuggestions(result.suggestions);
                setCurrentIndex(0);
                setFetched(true);
            } else {
                setError('No suggestions available at the moment.');
            }
        } catch (err) {
            setError('Something went wrong.');
        } finally {
            setLoading(false);
        }
    }, [sentRequest]);

    const handleUp = useCallback(async () => {
        if (!fetched) {
            if (!sentRequest) {
                await fetchSuggestions();
            }
            return;
        }
        if (suggestions.length === 0) return;
        setCurrentIndex((prev) =>
            prev === 0 ? suggestions.length - 1 : prev - 1
        );
    }, [fetched, sentRequest, fetchSuggestions, suggestions.length]);

    const handleDown = useCallback(async () => {
        if (!fetched) {
            if (!sentRequest) {
                await fetchSuggestions();
            }
            return;
        }
        if (suggestions.length === 0) return;
        setCurrentIndex((prev) =>
            prev === suggestions.length - 1 ? 0 : prev + 1
        );
    }, [fetched, sentRequest, fetchSuggestions, suggestions.length]);

    const currentUser = suggestions[currentIndex] ?? null;

    return (
        <div
            className={`rounded-2xl p-4 shadow-lg border transition-colors duration-300 w-full lg:max-w-[280px] ${
                darkMode
                    ? 'bg-gray-900 border-gray-700 text-white'
                    : 'bg-white border-gray-100 text-gray-800'
            }`}
            style={{ minWidth: '220px' }}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-3 px-1">
                <span className={`text-[12px] font-semibold tracking-wide ${darkMode ? 'text-[#A8A8A8]' : 'text-[#8E8E8E]'}`}>
                    Suggested for you
                </span>

                {/* Dropdown arrows */}
                <div className="flex gap-0.5">
                    <button
                        onClick={handleUp}
                        disabled={loading}
                        title="Previous"
                        className={`px-1.5 py-0.5 text-lg leading-none transition-colors ${darkMode ? 'text-[#A8A8A8] hover:text-white' : 'text-[#8E8E8E] hover:text-black'} disabled:opacity-30`}
                    >
                        ↑
                    </button>
                    <button
                        onClick={handleDown}
                        disabled={loading}
                        title="Next"
                        className={`px-1.5 py-0.5 text-lg leading-none transition-colors ${darkMode ? 'text-[#A8A8A8] hover:text-white' : 'text-[#8E8E8E] hover:text-black'} disabled:opacity-30`}
                    >
                        ↓
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="min-h-[70px]">
                {loading && (
                    <div className="py-4 flex justify-center">
                        <div className={`w-4 h-4 border-2 border-t-transparent rounded-full animate-spin ${darkMode ? 'border-[#A8A8A8]' : 'border-[#8E8E8E]'}`} />
                    </div>
                )}

                {!loading && error && (
                    <p className="text-[11px] text-red-500 px-1">{error}</p>
                )}

                {!loading && !error && !fetched && (
                    <p className={`text-[11px] px-1 ${darkMode ? 'text-[#A8A8A8]' : 'text-[#8E8E8E]'}`}>
                        Use the arrows to load suggestions
                    </p>
                )}

                {!loading && !error && fetched && suggestions.length === 0 && (
                    <p className={`text-[11px] px-1 ${darkMode ? 'text-[#A8A8A8]' : 'text-[#8E8E8E]'}`}>
                        No suggestions found
                    </p>
                )}

                {!loading && !error && fetched && currentUser && (
                    <div className="flex items-center gap-3 px-1">
                        {/* Avatar */}
                        <Link to={`/profile/${currentUser._id}`} className="shrink-0">
                            <div className={`w-[32px] h-[32px] rounded-full overflow-hidden ring-1 flex items-center justify-center ${darkMode ? 'ring-[#262626] bg-[#262626]' : 'ring-[#DBDBDB] bg-gray-200'}`}>
                                {currentUser.profilePicPathUrl ? (
                                    <img
                                        src={
                                            currentUser.profilePicPathUrl.startsWith('http')
                                                ? currentUser.profilePicPathUrl
                                                : `http://localhost:8000/uploads${currentUser.profilePicPathUrl.startsWith('/') ? '' : '/'}${currentUser.profilePicPathUrl.replace(/\\\\/g, '/')}`
                                        }
                                        alt=""
                                        className="w-full h-full object-cover"
                                        onError={(e) => { e.target.style.display = 'none'; }}
                                    />
                                ) : null}
                                {!currentUser.profilePicPathUrl && <User className={`w-4 h-4 ${darkMode ? 'text-[#A8A8A8]' : 'text-gray-500'}`} />}
                            </div>
                        </Link>

                        {/* User Details */}
                        <Link to={`/profile/${currentUser._id}`} className="flex-1 min-w-0 overflow-hidden">
                            <div className={`text-[14px] font-semibold leading-tight truncate ${darkMode ? 'text-white' : 'text-[#262626]'}`}>
                                {currentUser.username}
                            </div>
                            <div className={`text-[12px] truncate leading-tight ${darkMode ? 'text-[#A8A8A8]' : 'text-[#8E8E8E]'}`}>
                                {currentUser.fullName ?? currentUser.name ?? 'Suggested for you'}
                            </div>
                        </Link>

                        {/* Follow Button */}
                        <button
                            className="text-[#0095F6] text-[12px] font-semibold hover:text-[#00376B] whitespace-nowrap"
                        >
                            Follow
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default memo(Suggestion);