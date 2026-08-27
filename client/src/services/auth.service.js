import { request } from './api.js';

export const authService = {
  loginStep1: (email, password) => {
    return request('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
  },

  verify2FA: (tempToken, otp, isSetup = false) => {
    return request('/auth/verify-2fa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tempToken, otp, isSetup })
    });
  },

  getMe: (token) => {
    return request('/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  setup2FA: (token) => {
    return request('/auth/setup-2fa', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  confirm2FA: (token, otp) => {
    return request('/auth/confirm-2fa', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ otp })
    });
  }
};
