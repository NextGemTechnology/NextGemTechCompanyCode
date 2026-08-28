import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  FolderGit2,
  Inbox,
  FileText,
  Users,
  ShieldCheck,
  LogOut,
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  ExternalLink,
  Download,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { adminService } from '../services/admin.service.js';
import { ProjectModal } from '../components/admin/ProjectModal.jsx';
import { TwoFactorSetupModal } from '../components/admin/TwoFactorSetupModal.jsx';
import { ConfirmModal } from '../components/common/ConfirmModal.jsx';
import { LoadingSpinner } from '../components/common/LoadingSpinner.jsx';
import { getAssetUrl, formatDate } from '../utils/helpers.js';
import { companyConfig } from '../config/site.config.js';

export function AdminDashboard() {
  const { token, admin, logout } = useAuth();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  // Data states
  const [dashboardData, setDashboardData] = useState(null);
  const [projects, setProjects] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [applications, setApplications] = useState([]);
  const [subscribers, setSubscribers] = useState([]);

  // Modals
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [twoFactorModalOpen, setTwoFactorModalOpen] = useState(false);

  // Delete Confirm Modal State
  const [deleteConfirm, setDeleteConfirm] = useState({
    isOpen: false,
    type: '', // 'project' | 'contact' | 'application' | 'subscriber'
    id: null,
    title: ''
  });

  useEffect(() => {
    document.title = `Admin Dashboard | ${companyConfig.name}`;
    loadAllData();
  }, []);

  function showMessage(type, message) {
    setFeedback({ type, message });
    setTimeout(() => {
      setFeedback({ type: '', message: '' });
    }, 4000);
  }

  async function loadAllData() {
    setLoading(true);
    try {
      console.log('🔍 [AdminDashboard] Initiating full data load...');
      const [dashRes, projRes, contRes, appRes, subRes] = await Promise.allSettled([
        adminService.getDashboard(token),
        adminService.getProjects(token),
        adminService.getContacts(token),
        adminService.getApplications(token),
        adminService.getSubscribers(token)
      ]);

      if (dashRes.status === 'fulfilled') setDashboardData(dashRes.value);
      if (projRes.status === 'fulfilled') setProjects(projRes.value?.projects || []);
      if (contRes.status === 'fulfilled') setContacts(contRes.value?.contacts || []);
      if (appRes.status === 'fulfilled') setApplications(appRes.value?.applications || []);
      if (subRes.status === 'fulfilled') setSubscribers(subRes.value?.subscribers || []);

      console.log('✅ [AdminDashboard] All data loaded successfully:', {
        counts: dashRes.status === 'fulfilled' ? dashRes.value?.counts : null,
        projects: projRes.status === 'fulfilled' ? projRes.value?.projects?.length : 0,
        contacts: contRes.status === 'fulfilled' ? contRes.value?.contacts?.length : 0,
        applications: appRes.status === 'fulfilled' ? appRes.value?.applications?.length : 0,
        subscribers: subRes.status === 'fulfilled' ? subRes.value?.subscribers?.length : 0
      });
    } catch (err) {
      console.error('❌ [AdminDashboard] Load all data error:', err);
      showMessage('error', err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadDashboard() {
    setLoading(true);
    try {
      const res = await adminService.getDashboard(token);
      setDashboardData(res);
      console.log('✅ [AdminDashboard] Dashboard summary loaded:', res.counts);
    } catch (err) {
      console.error('❌ [AdminDashboard] Error loading summary:', err);
      showMessage('error', err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadProjects() {
    setLoading(true);
    try {
      const res = await adminService.getProjects(token);
      setProjects(res.projects || []);
      console.log('✅ [AdminDashboard] Projects loaded:', res.projects?.length);
    } catch (err) {
      console.error('❌ [AdminDashboard] Error loading projects:', err);
      showMessage('error', err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadContacts() {
    setLoading(true);
    try {
      const res = await adminService.getContacts(token);
      setContacts(res.contacts || []);
      console.log('✅ [AdminDashboard] Contacts loaded:', res.contacts?.length);
    } catch (err) {
      console.error('❌ [AdminDashboard] Error loading contacts:', err);
      showMessage('error', err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadApplications() {
    setLoading(true);
    try {
      const res = await adminService.getApplications(token);
      setApplications(res.applications || []);
      console.log('✅ [AdminDashboard] Applications loaded:', res.applications?.length);
    } catch (err) {
      console.error('❌ [AdminDashboard] Error loading applications:', err);
      showMessage('error', err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadSubscribers() {
    setLoading(true);
    try {
      const res = await adminService.getSubscribers(token);
      setSubscribers(res.subscribers || []);
      console.log('✅ [AdminDashboard] Subscribers loaded:', res.subscribers?.length);
    } catch (err) {
      console.error('❌ [AdminDashboard] Error loading subscribers:', err);
      showMessage('error', err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleTabChange(tab) {
    setActiveTab(tab);
    if (tab === 'dashboard') loadAllData();
    if (tab === 'projects') loadProjects();
    if (tab === 'contacts') loadContacts();
    if (tab === 'applications') loadApplications();
    if (tab === 'subscribers') loadSubscribers();
  }

  async function handleToggleProjectVisibility(id) {
    try {
      const res = await adminService.toggleProject(token, id);
      showMessage('success', res.message);
      loadProjects();
    } catch (err) {
      showMessage('error', err.message);
    }
  }

  function promptDelete(type, id, title) {
    setDeleteConfirm({
      isOpen: true,
      type,
      id,
      title
    });
  }

  async function handleConfirmDelete() {
    const { type, id } = deleteConfirm;
    setDeleteConfirm({ isOpen: false, type: '', id: null, title: '' });

    try {
      if (type === 'project') {
        const res = await adminService.deleteProject(token, id);
        showMessage('success', res.message);
        loadProjects();
      } else if (type === 'contact') {
        const res = await adminService.deleteContact(token, id);
        showMessage('success', res.message);
        loadContacts();
      } else if (type === 'application') {
        const res = await adminService.deleteApplication(token, id);
        showMessage('success', res.message);
        loadApplications();
      } else if (type === 'subscriber') {
        const res = await adminService.deleteSubscriber(token, id);
        showMessage('success', res.message);
        loadSubscribers();
      }
    } catch (err) {
      showMessage('error', err.message);
    }
  }

  return (
    <div className="container">
      <section className="admin">
        {/* Sidebar */}
        <aside>
          <img src="/nextgem-logo.jpg" alt="NEXTGEM Admin" />
          <div className="admin-profile">
            <b>{admin?.email || 'Administrator'}</b>
            <span>Role: {admin?.role || 'ADMIN'}</span>
          </div>

          <button
            className={activeTab === 'dashboard' ? 'active' : ''}
            onClick={() => handleTabChange('dashboard')}
          >
            <LayoutDashboard size={17} />
            Dashboard
          </button>

          <button
            className={activeTab === 'projects' ? 'active' : ''}
            onClick={() => handleTabChange('projects')}
          >
            <FolderGit2 size={17} />
            Projects
          </button>

          <button
            className={activeTab === 'contacts' ? 'active' : ''}
            onClick={() => handleTabChange('contacts')}
          >
            <Inbox size={17} />
            Inquiries
          </button>

          <button
            className={activeTab === 'applications' ? 'active' : ''}
            onClick={() => handleTabChange('applications')}
          >
            <FileText size={17} />
            Applications
          </button>

          <button
            className={activeTab === 'subscribers' ? 'active' : ''}
            onClick={() => handleTabChange('subscribers')}
          >
            <Users size={17} />
            Subscribers
          </button>

          <button
            className={activeTab === 'security' ? 'active' : ''}
            onClick={() => handleTabChange('security')}
          >
            <ShieldCheck size={17} />
            Security & 2FA
          </button>

          <button className="logout-btn" onClick={logout}>
            <LogOut size={17} />
            Sign Out
          </button>
        </aside>

        {/* Content Area */}
        <div className="admin-content">
          {feedback.message && (
            <div
              className={feedback.type === 'success' ? 'ok-msg' : 'err-msg'}
              style={{
                marginBottom: '20px',
                padding: '12px 16px',
                borderRadius: '8px',
                background: feedback.type === 'success' ? 'var(--good-bg)' : 'var(--danger-bg)'
              }}
            >
              {feedback.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              {feedback.message}
            </div>
          )}

          {/* DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <>
              <div className="admin-header">
                <h1>Overview</h1>
              </div>

              {loading && !dashboardData ? (
                <LoadingSpinner />
              ) : dashboardData ? (
                <>
                  <div className="admin-stats">
                    <div>
                      <small>Client Inquiries</small>
                      <b>{dashboardData.counts?.contacts || 0}</b>
                    </div>
                    <div>
                      <small>Job Applications</small>
                      <b>{dashboardData.counts?.applications || 0}</b>
                    </div>
                    <div>
                      <small>Projects</small>
                      <b>{dashboardData.counts?.projects || 0}</b>
                    </div>
                    <div>
                      <small>Newsletter Subscribers</small>
                      <b>{dashboardData.counts?.newsletter || 0}</b>
                    </div>
                  </div>

                  <h3 style={{ marginTop: '30px', marginBottom: '15px' }}>Recent Inquiries</h3>
                  {dashboardData.recent?.contacts?.length === 0 ? (
                    <p style={{ color: 'var(--muted)', fontSize: '13px' }}>No inquiries received yet.</p>
                  ) : (
                    <div className="admin-list">
                      {dashboardData.recent?.contacts?.map((item) => (
                        <div className="admin-item" key={item._id}>
                          <div className="admin-item-content">
                            <h3>{item.name} &bull; {item.subject}</h3>
                            <small>{item.email} &bull; {item.phone} &bull; {formatDate(item.createdAt)}</small>
                            <p>{item.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : null}
            </>
          )}

          {/* PROJECTS TAB */}
          {activeTab === 'projects' && (
            <>
              <div className="admin-header">
                <h1>Projects Manager</h1>
                <button
                  className="btn small"
                  onClick={() => {
                    setEditingProject(null);
                    setProjectModalOpen(true);
                  }}
                >
                  <Plus size={16} />
                  Add Project
                </button>
              </div>

              {loading ? (
                <LoadingSpinner />
              ) : projects.length === 0 ? (
                <div className="empty">
                  <h2>No projects added yet.</h2>
                  <p>Click "Add Project" to publish your first showcase project.</p>
                </div>
              ) : (
                <div className="admin-list">
                  {projects.map((proj) => (
                    <div className="admin-item" key={proj._id}>
                      {proj.imageUrl && (
                        <img
                          src={getAssetUrl(proj.imageUrl)}
                          alt={proj.title}
                          style={{ width: '100px', height: '65px', objectFit: 'cover', borderRadius: '6px' }}
                        />
                      )}
                      <div className="admin-item-content">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <h3>{proj.title}</h3>
                          <span
                            className={`badge ${
                              proj.status === 'Production'
                                ? 'status-production'
                                : proj.status === 'Beta'
                                ? 'status-beta'
                                : 'status-dev'
                            }`}
                          >
                            {proj.status}
                          </span>
                        </div>
                        <small>
                          Status: {proj.visibility.toUpperCase()} &bull; Updated: {formatDate(proj.updatedAt)}
                        </small>
                        <p>{proj.shortDescription}</p>
                      </div>

                      <div className="admin-item-actions">
                        <button
                          className={`toggle-btn ${proj.visibility}`}
                          onClick={() => handleToggleProjectVisibility(proj._id)}
                          title={`Click to switch to ${proj.visibility === 'published' ? 'draft' : 'published'}`}
                        >
                          {proj.visibility === 'published' ? <Eye size={13} /> : <EyeOff size={13} />}
                          {proj.visibility}
                        </button>

                        <button
                          className="btn ghost small"
                          onClick={() => {
                            setEditingProject(proj);
                            setProjectModalOpen(true);
                          }}
                          aria-label="Edit project"
                        >
                          <Edit2 size={14} />
                        </button>

                        <button
                          className="btn danger small"
                          onClick={() => promptDelete('project', proj._id, proj.title)}
                          aria-label="Delete project"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* INQUIRIES / CONTACTS TAB */}
          {activeTab === 'contacts' && (
            <>
              <div className="admin-header">
                <h1>Client Inquiries</h1>
              </div>

              {loading ? (
                <LoadingSpinner />
              ) : contacts.length === 0 ? (
                <div className="empty">
                  <h2>No inquiries received yet.</h2>
                  <p>Inquiries sent through the Contact form will appear here.</p>
                </div>
              ) : (
                <div className="admin-list">
                  {contacts.map((item) => (
                    <div className="admin-item" key={item._id}>
                      <div className="admin-item-content">
                        <h3>{item.name} &bull; {item.subject}</h3>
                        <small>
                          {item.email} &bull; {item.phone} &bull; {item.company ? `Company: ${item.company} • ` : ''}{formatDate(item.createdAt)}
                        </small>
                        <p>{item.message}</p>
                        {item.attachmentUrl && (
                          <div style={{ marginTop: '12px' }}>
                            <a
                              href={getAssetUrl(item.attachmentUrl)}
                              target="_blank"
                              rel="noreferrer"
                              className="btn ghost small"
                              style={{ display: 'inline-flex', gap: '6px' }}
                            >
                              <Download size={13} />
                              View Attachment
                            </a>
                          </div>
                        )}
                      </div>

                      <div className="admin-item-actions">
                        <button
                          className="btn danger small"
                          onClick={() => promptDelete('contact', item._id, `${item.name}'s inquiry`)}
                          aria-label="Delete inquiry"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* APPLICATIONS TAB */}
          {activeTab === 'applications' && (
            <>
              <div className="admin-header">
                <h1>Job Applications</h1>
              </div>

              {loading ? (
                <LoadingSpinner />
              ) : applications.length === 0 ? (
                <div className="empty">
                  <h2>No applications submitted yet.</h2>
                  <p>Job candidate submissions with resumes will appear here.</p>
                </div>
              ) : (
                <div className="admin-list">
                  {applications.map((app) => (
                    <div className="admin-item" key={app._id}>
                      <div className="admin-item-content">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <h3>{app.name}</h3>
                          <span className="badge status-dev">{app.role}</span>
                        </div>
                        <small>
                          {app.email} &bull; {app.phone} &bull; Submitted: {formatDate(app.createdAt)}
                        </small>
                        <p>{app.message}</p>
                        <div style={{ marginTop: '12px' }}>
                          <a
                            href={getAssetUrl(app.resumeUrl)}
                            target="_blank"
                            rel="noreferrer"
                            className="btn ghost small"
                            style={{ display: 'inline-flex', gap: '6px' }}
                          >
                            <Download size={13} />
                            Download Resume
                          </a>
                        </div>
                      </div>

                      <div className="admin-item-actions">
                        <button
                          className="btn danger small"
                          onClick={() => promptDelete('application', app._id, `${app.name}'s application`)}
                          aria-label="Delete application"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* SUBSCRIBERS TAB */}
          {activeTab === 'subscribers' && (
            <>
              <div className="admin-header">
                <h1>Newsletter Subscribers</h1>
              </div>

              {loading ? (
                <LoadingSpinner />
              ) : subscribers.length === 0 ? (
                <div className="empty">
                  <h2>No newsletter subscribers yet.</h2>
                </div>
              ) : (
                <div className="admin-list">
                  {subscribers.map((sub) => (
                    <div className="admin-item" key={sub._id}>
                      <div className="admin-item-content">
                        <h3>{sub.email}</h3>
                        <small>Subscribed on {formatDate(sub.subscribedAt || sub.createdAt)}</small>
                      </div>

                      <div className="admin-item-actions">
                        <button
                          className="btn danger small"
                          onClick={() => promptDelete('subscriber', sub._id, sub.email)}
                          aria-label="Remove subscriber"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* SECURITY & 2FA TAB */}
          {activeTab === 'security' && (
            <>
              <div className="admin-header">
                <h1>Security & Authentication</h1>
              </div>

              <div className="admin-list">
                <div className="admin-item">
                  <div className="admin-item-content">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <h3>Two-Factor Authentication (TOTP 2FA)</h3>
                      <span className="badge status-production">Active</span>
                    </div>
                    <small>
                      Protects the administrative dashboard with standard RFC 6238 Time-based One-Time Passwords (Google Authenticator, Microsoft Authenticator, 1Password, Apple Keychain).
                    </small>
                    <p>
                      Require 2FA verification on every administrative sign-in to prevent unauthorized access.
                    </p>
                  </div>
                  <div className="admin-item-actions">
                    <button
                      className="btn small"
                      onClick={() => setTwoFactorModalOpen(true)}
                    >
                      <ShieldCheck size={15} />
                      Configure / Reset 2FA
                    </button>
                  </div>
                </div>

                <div className="admin-item">
                  <div className="admin-item-content">
                    <h3>Server Security & Rate Limiting</h3>
                    <small>Active protections enabled</small>
                    <p>
                      &bull; Helmet HTTP Security Headers<br />
                      &bull; CORS Whitelist Policy<br />
                      &bull; Brute-force rate limiting on login and OTP endpoints<br />
                      &bull; Strict file extension and MIME type verification
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal
        isOpen={projectModalOpen}
        project={editingProject}
        token={token}
        onClose={() => {
          setProjectModalOpen(false);
          setEditingProject(null);
        }}
        onSaved={() => {
          showMessage('success', editingProject ? 'Project updated successfully.' : 'Project created successfully.');
          loadProjects();
        }}
      />

      {/* 2FA Setup Modal */}
      <TwoFactorSetupModal
        isOpen={twoFactorModalOpen}
        token={token}
        onClose={() => setTwoFactorModalOpen(false)}
        onActivated={() => {
          showMessage('success', '2FA successfully updated.');
        }}
      />

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isOpen={deleteConfirm.isOpen}
        title="Confirm Deletion"
        message={`Are you sure you want to permanently delete "${deleteConfirm.title}"? Associated uploaded files will also be removed.`}
        confirmText="Delete Permanently"
        isDanger={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false, type: '', id: null, title: '' })}
      />
    </div>
  );
}
