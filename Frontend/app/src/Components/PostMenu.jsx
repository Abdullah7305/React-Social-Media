import { memo } from 'react';
import { Pencil, Trash2 } from 'lucide-react';

const PostMenu = ({ onEdit, onDelete }) => {
    return (
        <div className="absolute top-10 right-0 mt-2 w-40 bg-white rounded-xl shadow-lg border border-gray-100 z-10 overflow-hidden">
            <button
                onClick={onEdit}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition"
            >
                <Pencil className="w-4 h-4 text-gray-500" />
                Update Post
            </button>
            <button
                onClick={onDelete}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition border-t border-gray-100"
            >
                <Trash2 className="w-4 h-4 text-red-500" />
                Delete Post
            </button>
        </div>
    );
};

export default memo(PostMenu);
