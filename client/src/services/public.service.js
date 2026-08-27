import { request } from './api.js';

export const publicService = {
  getProjects: () => {
    return request('/projects');
  },

  submitContact: (formData) => {
    return request('/contact', {
      method: 'POST',
      body: formData
    });
  },

  submitApplication: (formData) => {
    return request('/applications', {
      method: 'POST',
      body: formData
    });
  },

  subscribeNewsletter: (email) => {
    return request('/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
  },

  checkHealth: () => {
    return request('/health');
  }
};
