import { request } from './api.js';

export const adminService = {
  getDashboard: (token) => {
    return request('/admin/dashboard', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  getProjects: (token) => {
    return request('/admin/projects', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  createProject: (token, formData) => {
    return request('/admin/projects', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    });
  },

  updateProject: (token, id, formData) => {
    return request(`/admin/projects/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    });
  },

  toggleProject: (token, id) => {
    return request(`/admin/projects/${id}/toggle`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  deleteProject: (token, id) => {
    return request(`/admin/projects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  getContacts: (token) => {
    return request('/admin/contacts', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  deleteContact: (token, id) => {
    return request(`/admin/contacts/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  getApplications: (token) => {
    return request('/admin/applications', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  deleteApplication: (token, id) => {
    return request(`/admin/applications/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  getSubscribers: (token) => {
    return request('/admin/subscribers', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  deleteSubscriber: (token, id) => {
    return request(`/admin/subscribers/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
  }
};
