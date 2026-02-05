export const getImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http')) return url;

    // Prepend backend URL if it's a relative path (e.g. /media/...)
    // import.meta.env.VITE_API_URL is typically something like https://backend.com/api/
    const backendBase = import.meta.env.VITE_API_URL?.replace('/api/', '') || 'https://restaunt-o53v.onrender.com';

    return `${backendBase}${url.startsWith('/') ? '' : '/'}${url}`;
};
