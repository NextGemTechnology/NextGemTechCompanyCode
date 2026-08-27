export const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

export const STORAGE_KEYS = {
  THEME: 'ng-theme',
  AUTH_TOKEN: 'ng-admin-token',
  AUTH_ADMIN: 'ng-admin-user'
};
