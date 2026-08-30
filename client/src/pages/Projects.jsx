import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { LoadingSpinner } from '../components/common/LoadingSpinner.jsx';
import { companyConfig } from '../config/site.config.js';
import { publicService } from '../services/public.service.js';
import { getAssetUrl } from '../utils/helpers.js';

export function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = `Projects | ${companyConfig.name}`;
    window.scrollTo(0, 0);

    publicService
      .getProjects()
      .then((res) => {
        if (res.projects) {
          setProjects(res.projects);
        }
      })
      .catch(() => {})
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const formatExternalUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `https://${url}`;
  };

  return (
    <>
      <PageHeader
        eyebrow="Portfolio & Products"
        title="Engineering work published by NEXTGEM."
        text="Real-world software engineering projects and products published directly from our administration platform."
      />

      <section className="section container">
        {loading ? (
          <LoadingSpinner text="Fetching published projects..." />
        ) : projects.length === 0 ? (
          <div className="empty">
            <h2>No public projects published yet.</h2>
            <p>Projects published by our administration team will automatically appear here once created in Admin Dashboard.</p>
          </div>
        ) : (
          <div className="projects">
            {projects.map((project) => (
              <article key={project._id}>
                {project.imageUrl && (
                  <img src={getAssetUrl(project.imageUrl)} alt={project.title} loading="lazy" />
                )}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <small>{project.status || 'Production'}</small>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.shortDescription}</p>

                  {project.technologies && project.technologies.length > 0 && (
                    <div className="tags">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  )}

                  <div className="links" style={{ marginTop: '16px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {project.liveUrl ? (
                      <a href={formatExternalUrl(project.liveUrl)} target="_blank" rel="noreferrer" className="btn small">
                        Live Demo / Project Link <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <a href="/contact" className="btn small">
                        Inquire About Project <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={formatExternalUrl(project.githubUrl)} target="_blank" rel="noreferrer" className="btn ghost small">
                        GitHub Repository <Github size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
