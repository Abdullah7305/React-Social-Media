// Utility to construct consistent profile/post image URLs
// Handles both relative paths (e.g. '/image-xxx.jpg') and legacy full absolute paths
export const getImageUrl = (pathUrl, type = 'profile') => {
  if (!pathUrl) return null;

  if (typeof pathUrl === 'string' && pathUrl.startsWith('http')) {
    return pathUrl;
  }

  let p = pathUrl;

  // Extract after 'uploads' if present (for legacy full paths from multer req.file.path)
  if (p.includes('uploads')) {
    p = p.split('uploads').pop();
  }

  // Normalize leading slashes
  p = p.replace(/^[/\\]+/, '/');

  // For profile pics and post media, the static is served under /uploads
  const base = 'http://localhost:8000/uploads';
  return `${base}${p.startsWith('/') ? '' : '/'}${p}`;
};

export const getProfileImageUrl = (profilePicPathUrl) => getImageUrl(profilePicPathUrl, 'profile');
