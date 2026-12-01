export const getOptimizedImageUrl = (url, width = 800) => {
  if (!url || typeof url !== 'string') return '';

  if (url.includes('res.cloudinary.com/') && url.includes('/image/upload/')) {
    // Avoid duplicating transformation segments
    const [prefix, rest] = url.split('/image/upload/');
    const cleanedRest = rest.replace(/^f_auto,q_auto[^/]*\//, '');
    return `${prefix}/image/upload/f_auto,q_auto,w_${width},c_limit/${cleanedRest}`;
  }

  if (url.includes('images.unsplash.com/')) {
    const base = url.replace(/[?&]w=\d+/g, '').replace(/[?&]fm=\w+/g, '');
    const sep = base.includes('?') ? '&' : '?';
    return `${base}${sep}fm=webp&w=${width}&q=80`;
  }

  return url;
};

export const getResponsiveSrcSet = (url, widths = [400, 720, 1080]) => {
  if (!url) return undefined;
  return widths
    .map((w) => `${getOptimizedImageUrl(url, w)} ${w}w`)
    .join(', ');
};
