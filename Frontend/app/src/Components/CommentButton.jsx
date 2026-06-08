import { memo } from 'react';
import { MessageCircle } from 'lucide-react';

const CommentButton = ({ isOpen, onToggle, darkMode = false }) => {
    return (
    <button
      type="button"
      className={`flex items-center gap-2 cursor-pointer transition ${isOpen ? 'text-blue-500' : darkMode ? 'text-[#A8A8A8] hover:text-white' : 'text-gray-500 hover:text-blue-500'
        }`}
      onClick={onToggle}
    >
      <MessageCircle className="w-6 h-6" />
      <span className="text-sm font-medium">Comment</span>
    </button>
  );
};

export default memo(CommentButton);
