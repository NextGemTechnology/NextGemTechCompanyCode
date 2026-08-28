import { API_BASE_URL } from '../config/constants.js';

/**
 * Returns full accessible URL for uploaded assets (resumes, project images, attachments)
 * Appends VITE_API_URL host prefix for relative /uploads/... paths
 */
export function getAssetUrl(path) {
  if (!path || typeof path !== 'string') return '';

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  const host = API_BASE_URL.replace(/\/api\/?$/, '').replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  return `${host}${cleanPath}`;
}

export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return 'N/A';
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return 'N/A';
  }
}

export function truncate(text, max = 120) {
  if (!text) return '';
  if (text.length <= max) return text;
  return text.slice(0, max) + '...';
}
