import { API_BASE_URL } from '../config/constants.js';

export function getAssetUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const host = API_BASE_URL.replace('/api', '');
  return `${host}${path.startsWith('/') ? '' : '/'}${path}`;
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const d = new Date(dateString);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function truncate(text, max = 120) {
  if (!text) return '';
  if (text.length <= max) return text;
  return text.slice(0, max) + '...';
}
