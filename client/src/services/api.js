import { API_BASE_URL, STORAGE_KEYS } from '../config/constants.js';

export async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  const headers = {
    ...options.headers
  };
  
  if (token && !headers.Authorization && !headers.authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers
  };

  if (import.meta.env.DEV || window.location.hostname === 'localhost') {
    console.log(`🌐 [API Request] ${config.method || 'GET'} ${url}`);
  }

  try {
    const res = await fetch(url, config);
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      console.error(`❌ [API Error] ${config.method || 'GET'} ${url} (${res.status}):`, data);
      const errorMsg = data.message || `Request failed with status ${res.status}`;
      const error = new Error(errorMsg);
      error.status = res.status;
      error.data = data;
      throw error;
    }

    if (import.meta.env.DEV || window.location.hostname === 'localhost') {
      console.log(`✅ [API Response] ${config.method || 'GET'} ${url}:`, data);
    }
    return data;
  } catch (err) {
    if (!err.status && err.name === 'TypeError') {
      console.error(`❌ [Network Error] ${url}:`, err.message);
      throw new Error('Unable to connect to server. Please check your network or server status.');
    }
    throw err;
  }
}
