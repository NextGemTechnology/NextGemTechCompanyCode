import React, { useState, useEffect, useRef } from 'react';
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
  CheckCircle2,
  PanelLeft,
  PanelLeftClose,
  Menu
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

  const getItemId = (item) => item?._id || item?.id || '';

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

  // Side Panel state: Hover (expand/collapse) + Pin/Lock button
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const [sidebarHovered, setSidebarHovered] = useState(false);
  const isSidebarExpanded = sidebarPinned || sidebarHovered;
  const sidebarRef = useRef(null);

  // Outside click listener: when pinned/open, clicking outside collapses/unpins it
  useEffect(() => {
    function handleClickOutside(event) {
      if (sidebarPinned && sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setSidebarPinned(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [sidebarPinned]);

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
    <div className={`admin-viewport-layout ${isSidebarExpanded ? 'sidebar-expanded' : ''} ${sidebarPinned ? 'sidebar-pinned' : ''}`}>
      {/* Mobile Top Bar */}
      <div className="admin-mobile-top-bar">
        <button
          type="button"
          className={`btn ghost small admin-panel-toggle-btn ${sidebarPinned ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setSidebarPinned((prev) => !prev);
          }}
          title={sidebarPinned ? 'Collapse Side Panel' : 'Expand Side Panel'}
        >
          <Menu size={16} />
          <span>Side Panel</span>
        </button>
        <span className="admin-current-section-badge">{activeTab.toUpperCase()}</span>
      </div>

      {/* Backdrop overlay on mobile when panel is pinned open */}
      {sidebarPinned && (
        <div
          className="admin-sidebar-backdrop"
          onClick={() => setSidebarPinned(false)}
        />
      )}

      {/* Fixed to Screen Left Edge Sidebar */}
      <aside
        ref={sidebarRef}
        className={`admin-fixed-sidebar ${isSidebarExpanded ? 'expanded' : 'collapsed'} ${sidebarPinned ? 'pinned' : ''}`}
        onMouseEnter={() => setSidebarHovered(true)}
        onMouseLeave={() => setSidebarHovered(false)}
      >
        <div className="sidebar-top-bar">
          <div className="sidebar-brand">
            <img src="/nextgem-logo.jpg" alt="NEXTGEM Admin" className="sidebar-logo-img" />
            <span className="sidebar-brand-name">NEXTGEM</span>
          </div>
          <button
            type="button"
            className={`panel-pin-btn ${sidebarPinned ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setSidebarPinned((prev) => !prev);
            }}
            title={sidebarPinned ? 'Unpin side panel (auto-hide on mouse leave)' : 'Pin side panel open (keep open)'}
            aria-label={sidebarPinned ? 'Unpin side panel' : 'Pin side panel open'}
          >
            {sidebarPinned ? <PanelLeftClose size={18} /> : <PanelLeft size={18} />}
          </button>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">
            <span>{(admin?.email || 'A')[0].toUpperCase()}</span>
            <span className="online-indicator" />
          </div>
          <div className="admin-details">
            <b title={admin?.email || 'Administrator'}>{admin?.email || 'Administrator'}</b>
            <span>Role: {admin?.role || 'ADMIN'}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button
            type="button"
            className={activeTab === 'dashboard' ? 'active' : ''}
            onClick={() => handleTabChange('dashboard')}
            title="Dashboard"
          >
            <div className="nav-icon-wrap"><LayoutDashboard size={19} /></div>
            <span className="nav-text">Dashboard</span>
          </button>

          <button
            type="button"
            className={activeTab === 'projects' ? 'active' : ''}
            onClick={() => handleTabChange('projects')}
            title="Projects"
          >
            <div className="nav-icon-wrap"><FolderGit2 size={19} /></div>
            <span className="nav-text">Projects</span>
          </button>

          <button
            type="button"
            className={activeTab === 'contacts' ? 'active' : ''}
            onClick={() => handleTabChange('contacts')}
            title="Inquiries"
          >
            <div className="nav-icon-wrap"><Inbox size={19} /></div>
            <span className="nav-text">Inquiries</span>
          </button>

          <button
            type="button"
            className={activeTab === 'applications' ? 'active' : ''}
            onClick={() => handleTabChange('applications')}
            title="Applications"
          >
            <div className="nav-icon-wrap"><FileText size={19} /></div>
            <span className="nav-text">Applications</span>
          </button>

          <button
            type="button"
            className={activeTab === 'subscribers' ? 'active' : ''}
            onClick={() => handleTabChange('subscribers')}
            title="Subscribers"
          >
            <div className="nav-icon-wrap"><Users size={19} /></div>
            <span className="nav-text">Subscribers</span>
          </button>

          <button
            type="button"
            className={activeTab === 'security' ? 'active' : ''}
            onClick={() => handleTabChange('security')}
            title="Security & 2FA"
          >
            <div className="nav-icon-wrap"><ShieldCheck size={19} /></div>
            <span className="nav-text">Security & 2FA</span>
          </button>

          <button type="button" className="logout-btn" onClick={logout} title="Sign Out">
            <div className="nav-icon-wrap"><LogOut size={19} /></div>
            <span className="nav-text">Sign Out</span>
          </button>
        </nav>
      </aside>

      {/* Main Content Area - Positioned to the right of fixed sidebar */}
      <main
        className="admin-main-wrapper"
        onClick={() => {
          if (sidebarPinned) {
            setSidebarPinned(false);
          }
        }}
      >
        <div className="admin-main-container">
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
                  {projects.map((proj) => {
                    const projId = getItemId(proj);
                    return (
                      <div className="admin-item" key={projId || proj.title}>
                        {proj.imageUrl && (
                          <img
                            src={getAssetUrl(proj.imageUrl)}
                            alt={proj.title || 'Project'}
                            style={{ width: '100px', height: '65px', objectFit: 'cover', borderRadius: '6px' }}
                          />
                        )}
                        <div className="admin-item-content">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                            <h3>{proj.title || 'N/A'}</h3>
                            <span
                              className={`badge ${
                                proj.status === 'Production'
                                  ? 'status-production'
                                  : proj.status === 'Beta'
                                  ? 'status-beta'
                                  : 'status-dev'
                              }`}
                            >
                              {proj.status || 'Dev'}
                            </span>
                            <code className="id-chip">{projId ? projId.substring(0, 10) + '...' : 'N/A'}</code>
                          </div>
                          <small>
                            Status: {(proj.visibility || 'draft').toUpperCase()} &bull; Updated: {formatDate(proj.updatedAt || proj.createdAt)}
                          </small>
                          <p>{proj.shortDescription || 'N/A'}</p>
                        </div>

                        <div className="admin-item-actions">
                          <button
                            className={`toggle-btn ${proj.visibility || 'draft'}`}
                            onClick={() => handleToggleProjectVisibility(projId)}
                            title={`Click to switch to ${proj.visibility === 'published' ? 'draft' : 'published'}`}
                          >
                            {proj.visibility === 'published' ? <Eye size={13} /> : <EyeOff size={13} />}
                            {proj.visibility || 'draft'}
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
                            onClick={() => promptDelete('project', projId, proj.title || 'Project')}
                            aria-label="Delete project"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* INQUIRIES / CONTACTS TAB */}
          {activeTab === 'contacts' && (
            <>
              <div className="admin-header">
                <h1>Client Inquiries ({contacts.length})</h1>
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
                  {contacts.map((item) => {
                    const itemId = getItemId(item);
                    return (
                      <div className="admin-item" key={itemId || item.email}>
                        <div className="admin-item-content">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                            <h3>{item.name || 'N/A'} &bull; {item.subject || 'N/A'}</h3>
                            <code className="id-chip">{itemId ? itemId.substring(0, 10) + '...' : 'N/A'}</code>
                          </div>
                          <small>
                            Email: {item.email || 'N/A'} &bull; Phone: {item.phone || 'N/A'} &bull; {item.company ? `Company: ${item.company} • ` : ''}Date: {formatDate(item.createdAt)}
                          </small>
                          <p>{item.message || 'N/A'}</p>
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
                            onClick={() => promptDelete('contact', itemId, `${item.name || 'Client'}'s inquiry`)}
                            aria-label="Delete inquiry"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* APPLICATIONS TAB */}
          {activeTab === 'applications' && (
            <>
              <div className="admin-header">
                <h1>Job Applications ({applications.length})</h1>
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
                  {applications.map((app) => {
                    const appId = getItemId(app);
                    return (
                      <div className="admin-item" key={appId || app.email}>
                        <div className="admin-item-content">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
                            <h3>{app.name || 'N/A'}</h3>
                            <span className="badge status-dev">{app.role || 'N/A'}</span>
                            <code className="id-chip">{appId ? appId.substring(0, 10) + '...' : 'N/A'}</code>
                          </div>
                          <small>
                            Email: {app.email || 'N/A'} &bull; Phone: {app.phone || 'N/A'} &bull; Submitted: {formatDate(app.createdAt)}
                          </small>
                          <p>{app.message || 'N/A'}</p>
                          {app.resumeUrl && (
                            <div style={{ marginTop: '12px' }}>
                              <a
                                href={getAssetUrl(app.resumeUrl)}
                                target="_blank"
                                rel="noreferrer"
                                className="btn ghost small"
                                style={{ display: 'inline-flex', gap: '6px' }}
                              >
                                <Download size={13} />
                                Download Resume / CV
                              </a>
                            </div>
                          )}
                        </div>

                        <div className="admin-item-actions">
                          <button
                            className="btn danger small"
                            onClick={() => promptDelete('application', appId, `${app.name || 'Candidate'}'s application`)}
                            aria-label="Delete application"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* SUBSCRIBERS TAB */}
          {activeTab === 'subscribers' && (
            <>
              <div className="admin-header">
                <h1>Newsletter Subscribers ({subscribers.length})</h1>
              </div>

              {loading ? (
                <LoadingSpinner />
              ) : subscribers.length === 0 ? (
                <div className="empty">
                  <h2>No newsletter subscribers yet.</h2>
                </div>
              ) : (
                <div className="admin-table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Subscriber ID (_id)</th>
                        <th>Email Address</th>
                        <th>Subscribed Date</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subscribers.map((sub) => {
                        const subId = getItemId(sub);
                        return (
                          <tr key={subId || sub.email}>
                            <td>
                              <code className="id-chip">{subId ? subId.substring(0, 12) + '...' : 'N/A'}</code>
                            </td>
                            <td>
                              <strong style={{ color: 'var(--fg)' }}>{sub.email || 'N/A'}</strong>
                            </td>
                            <td>
                              <span style={{ color: 'var(--muted)', fontSize: '13px' }}>
                                {formatDate(sub.subscribedAt || sub.createdAt)}
                              </span>
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <button
                                className="btn danger small"
                                onClick={() => promptDelete('subscriber', subId, sub.email || 'Subscriber')}
                                aria-label="Remove subscriber"
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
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
      </main>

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
