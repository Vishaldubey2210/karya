export const getOptimizedImageUrl = (url, width = 800, height = null) => {
  if (!url || typeof url !== 'string') return '';

  if (url.includes('res.cloudinary.com/') && url.includes('/image/upload/')) {
    const [prefix, rest] = url.split('/image/upload/');
    const cleanedRest = rest.replace(/^f_auto,q_auto[^/]*\//, '');
    const transform = height
      ? `f_auto,q_auto,w_${width},h_${height},c_fill,g_auto`
      : `f_auto,q_auto,w_${width},c_limit`;
    return `${prefix}/image/upload/${transform}/${cleanedRest}`;
  }

  if (url.includes('images.unsplash.com/')) {
    const base = url.replace(/[?&]w=\d+/g, '').replace(/[?&]fm=\w+/g, '');
    const sep = base.includes('?') ? '&' : '?';
    return `${base}${sep}fm=webp&w=${width}&q=80`;
  }

  return url;
};

export const getResponsiveSrcSet = (url, widths = [320, 520, 800], aspectRatio = null) => {
  if (!url) return undefined;
  return widths
    .map((w) => {
      const h = aspectRatio ? Math.round(w * aspectRatio) : null;
      return `${getOptimizedImageUrl(url, w, h)} ${w}w`;
    })
    .join(', ');
};
