import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { adminService } from '../../services/admin.service.js';
import { getAssetUrl } from '../../utils/helpers.js';

export function ProjectModal({ isOpen, project, token, onClose, onSaved }) {
  const [formData, setFormData] = useState({
    title: '',
    shortDescription: '',
    description: '',
    technologies: '',
    liveUrl: '',
    githubUrl: '',
    status: 'Production',
    visibility: 'published',
    featured: false
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        shortDescription: project.shortDescription || '',
        description: project.description || '',
        technologies: Array.isArray(project.technologies) ? project.technologies.join(', ') : '',
        liveUrl: project.liveUrl || '',
        githubUrl: project.githubUrl || '',
        status: project.status || 'Production',
        visibility: project.visibility || 'published',
        featured: !!project.featured
      });
    } else {
      setFormData({
        title: '',
        shortDescription: '',
        description: '',
        technologies: '',
        liveUrl: '',
        githubUrl: '',
        status: 'Production',
        visibility: 'published',
        featured: false
      });
    }
    setImageFile(null);
    setError('');
  }, [project, isOpen]);

  if (!isOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('shortDescription', formData.shortDescription);
      data.append('description', formData.description);
      data.append('technologies', formData.technologies);
      data.append('liveUrl', formData.liveUrl);
      data.append('githubUrl', formData.githubUrl);
      data.append('status', formData.status);
      data.append('visibility', formData.visibility);
      data.append('featured', String(formData.featured));

      if (imageFile) {
        data.append('image', imageFile);
      }

      if (project && project._id) {
        await adminService.updateProject(token, project._id, data);
      } else {
        await adminService.createProject(token, data);
      }

      onSaved();
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save project.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '680px' }}>
        <div className="modal-header">
          <h3>{project ? 'Edit Project' : 'Create New Project'}</h3>
          <button onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {error && (
          <div className="err-msg" style={{ marginBottom: '16px' }}>
            <AlertCircle size={15} />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="project-form-grid" style={{ padding: 0, border: 0, background: 'none', boxShadow: 'none' }}>
          <label className="full-width">
            Project Title *
            <input
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. HireMind-AI Enterprise Suite"
            />
          </label>

          <label className="full-width">
            Short Tagline / Summary *
            <input
              required
              value={formData.shortDescription}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
              placeholder="Brief summary for project cards"
            />
          </label>

          <label className="full-width">
            Full Description *
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detailed architecture, feature list, and background"
            />
          </label>

          <label className="full-width">
            Technologies (comma separated)
            <input
              value={formData.technologies}
              onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
              placeholder="React, Java Spring Boot, MySQL, Docker"
            />
          </label>

          <label>
            Live Demo / Website URL
            <input
              type="url"
              value={formData.liveUrl}
              onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
              placeholder="https://example.com"
            />
          </label>

          <label>
            GitHub Repository URL
            <input
              type="url"
              value={formData.githubUrl}
              onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
              placeholder="https://github.com/org/repo"
            />
          </label>

          <label>
            Development Status
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="Beta">Beta</option>
              <option value="Production">Production</option>
              <option value="MVP">MVP</option>
              <option value="Completed">Completed</option>
              <option value="In Development">In Development</option>
            </select>
          </label>

          <label>
            Visibility Status
            <select
              value={formData.visibility}
              onChange={(e) => setFormData({ ...formData, visibility: e.target.value })}
            >
              <option value="published">Published (Public)</option>
              <option value="draft">Draft (Hidden)</option>
              <option value="archived">Archived</option>
            </select>
          </label>

          <label className="full-width" style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              style={{ width: 'auto' }}
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            />
            Feature this project prominently on the homepage
          </label>

          <label className="full-width">
            Project Image / Banner (Optional)
            {project?.imageUrl && !imageFile && (
              <div style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img
                  src={getAssetUrl(project.imageUrl)}
                  alt="Current preview"
                  style={{ width: '80px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
                />
                <small style={{ color: 'var(--muted)' }}>Current image saved. Uploading new file will replace it.</small>
              </div>
            )}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => setImageFile(e.target.files[0] || null)}
            />
          </label>

          <div className="full-width" style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '15px' }}>
            <button type="button" className="btn ghost small" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn small" disabled={loading}>
              {loading ? 'Saving...' : project ? 'Update Project' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
