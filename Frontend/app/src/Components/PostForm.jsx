import { memo, useState, useRef } from 'react';
import { createPostRequest } from '../Services/post.services';

import { updatePostApi } from '../Services/post.services';

const PostForm = ({ onClose, initialData = null, mode = "create" }) => {
    const [title, setTitle] = useState(initialData?.title || '');
    const [description, setDescription] = useState(initialData?.description || '');
    
    // Unified media: images (max 5) + 1 video
    const [imagePreviews, setImagePreviews] = useState(
        initialData?.images 
            ? initialData.images.map(img => `http://localhost:8000/uploads${img.startsWith('/') ? '' : '/'}${img.replace(/\\\\/g, '/')}`) 
            : []
    );
    const [imageFiles, setImageFiles] = useState([]);
    
    const [videoPreview, setVideoPreview] = useState(
        initialData?.videoUrl 
            ? `http://localhost:8000/uploads${initialData.videoUrl.startsWith('/') ? '' : '/'}${initialData.videoUrl.replace(/\\\\/g, '/')}` 
            : null
    );
    const [videoFile, setVideoFile] = useState(null);
    
    const [isSubmitting, setIsSubmitting] = useState(false);
    const mediaInputRef = useRef(null);

    // Single input handler for photos + video
    const handleMediaChange = (e) => {
        const selectedFiles = Array.from(e.target.files || []);
        if (selectedFiles.length === 0) return;

        let newImageFiles = [...imageFiles];
        let newImagePreviews = [...imagePreviews];
        let newVideoFile = videoFile;
        let newVideoPreview = videoPreview;

        selectedFiles.forEach(file => {
            const isImage = file.type.startsWith('image/');
            const isVideo = file.type.startsWith('video/');

            if (isImage) {
                if (newImageFiles.length >= 5) {
                    alert("Maximum 5 images allowed.");
                    return;
                }
                newImageFiles.push(file);

                const reader = new FileReader();
                reader.onloadend = () => {
                    newImagePreviews.push(reader.result);
                    setImagePreviews([...newImagePreviews]);
                };
                reader.readAsDataURL(file);
            } 
            else if (isVideo) {
                if (newVideoFile) {
                    alert("Only 1 video is allowed. Remove the current video first.");
                    return;
                }
                if (file.size > 5 * 1024 * 1024) {
                    alert("Video must be under 5MB.");
                    return;
                }
                if (!['video/mp4', 'video/quicktime'].includes(file.type)) {
                    alert("Only .mp4 and .mov videos are allowed.");
                    return;
                }
                newVideoFile = file;

                const reader = new FileReader();
                reader.onloadend = () => {
                    setVideoPreview(reader.result);
                };
                reader.readAsDataURL(file);
            }
        });

        setImageFiles(newImageFiles);
        setVideoFile(newVideoFile);
        
        // Reset input so same files can be selected again if needed
        e.target.value = '';
    };

    const handleMediaClick = () => {
        mediaInputRef.current.click();
    };

    const removeImage = (index) => {
        const newFiles = imageFiles.filter((_, i) => i !== index);
        const newPreviews = imagePreviews.filter((_, i) => i !== index);
        setImageFiles(newFiles);
        setImagePreviews(newPreviews);
    };

    const removeVideo = () => {
        setVideoFile(null);
        setVideoPreview(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const userStr = localStorage.getItem('user');
            if (!userStr) {
                console.error("User not found in local storage");
                return;
            }
            
            const user = JSON.parse(userStr);
            const userId = user._id || user.id;

            const formData = new FormData();
            formData.append('title', title);
            formData.append('description', description);
            
            // Append multiple images
            imageFiles.forEach(file => {
                formData.append('images', file);
            });
            
            // Append video if selected
            if (videoFile) {
                formData.append('video', videoFile);
            }

            setIsSubmitting(true);
            let responseData;
            
            if (mode === 'create') {
                responseData = await createPostRequest(userId, formData);
            } else {
                responseData = await updatePostApi(initialData._id, formData);
            }
            
            const { result, response } = responseData;
            
            if (response && response.status >= 200 && response.status < 300) {
                console.log(`Post ${mode}d successfully:`, result);
                if (onClose) onClose();
            } else {
                console.error(`Failed to ${mode} post:`, result);
            }
        } catch (error) {
            console.error("Error creating post:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        setTitle('');
        setDescription('');
        setImageFiles([]);
        setImagePreviews([]);
        setVideoFile(null);
        setVideoPreview(null);
        if (onClose) onClose();
    };

    return (
        <div className="w-full bg-white rounded-xl shadow-2xl p-5">
            <h2 className="text-xl font-bold mb-4 text-gray-800">{mode === 'create' ? 'Create a New Post' : 'Update Post'}</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input 
                        type="text" 
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-900"
                        placeholder="Enter post title"
                        required
                    />
                </div>
                
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea 
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px] text-sm text-gray-900"
                        placeholder="What's on your mind?"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Photos &amp; Video (max 5 photos + 1 video ≤5MB)
                    </label>
                    
                    {/* Single compact upload area */}
                    <div 
                        onClick={handleMediaClick}
                        className="border-2 border-dashed border-gray-300 rounded-md p-4 text-center cursor-pointer hover:bg-gray-50 transition min-h-[90px] flex flex-col justify-center"
                    >
                        <div className="text-gray-500 text-sm">
                            <span className="block text-xl mb-1">📷 + 🎥</span>
                            <div>Click to add photos (up to 5) or 1 video (.mp4 / .mov)</div>
                            <div className="text-[10px] mt-1 text-gray-400">Multiple selection supported</div>
                        </div>
                        <input 
                            type="file" 
                            ref={mediaInputRef}
                            onChange={handleMediaChange}
                            accept="image/*,video/mp4,video/quicktime,.mov,.mp4"
                            multiple
                            className="hidden"
                        />
                    </div>

                    {/* Compact preview area - fixed max height so form doesn't grow */}
                    {(imagePreviews.length > 0 || videoPreview) && (
                        <div className="mt-2 p-2 bg-gray-50 rounded-md max-h-[110px] overflow-auto border border-gray-200">
                            <div className="flex flex-wrap gap-2">
                                {/* Image previews */}
                                {imagePreviews.map((preview, index) => (
                                    <div key={index} className="relative w-16 h-16 flex-shrink-0">
                                        <img 
                                            src={preview} 
                                            alt={`img-${index}`} 
                                            className="w-full h-full object-cover rounded border" 
                                        />
                                        <button
                                            type="button"
                                            onClick={(e) => { e.stopPropagation(); removeImage(index); }}
                                            className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px] leading-none"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}

                                {/* Video preview (compact) */}
                                {videoPreview && (
                                    <div className="relative w-16 h-16 flex-shrink-0 bg-black rounded overflow-hidden border">
                                        <video 
                                            src={videoPreview} 
                                            className="w-full h-full object-cover" 
                                        />
                                        <button
                                            type="button"
                                            onClick={(e) => { e.stopPropagation(); removeVideo(); }}
                                            className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px] leading-none"
                                        >
                                            ×
                                        </button>
                                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[8px] text-center py-0.5">
                                            VIDEO
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="text-[10px] text-gray-500 mt-1">
                                {imagePreviews.length}/5 photos • {videoPreview ? '1' : '0'}/1 video
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                    <button 
                        type="button" 
                        onClick={handleCancel}
                        className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:opacity-50"
                    >
                        {isSubmitting ? (mode === 'create' ? 'Posting...' : 'Updating...') : (mode === 'create' ? 'Post' : 'Update')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default memo(PostForm);
