import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { LoadingSpinner } from '../components/common/LoadingSpinner.jsx';
import { companyConfig } from '../config/site.config.js';
import { publicService } from '../services/public.service.js';
import { getAssetUrl } from '../utils/helpers.js';

const defaultShowcaseProjects = [
  {
    _id: 'flagship-hiremind-ai',
    title: 'HireMind-AI Enterprise Suite',
    shortDescription: 'AI-driven candidate screening, automated recruitment pipelines, and enterprise HR workflow platform.',
    description: 'HireMind-AI is NEXTGEM TECHNOLOGY flagship talent acquisition platform built with Java Spring Boot microservices, React + Vite web frontend, and intelligent AI candidate summarization.',
    status: 'Production',
    technologies: ['React 18', 'Vite', 'Java Spring Boot', 'Node.js', 'MongoDB', 'Docker', 'AI Agents'],
    liveUrl: 'https://nextgem-technology.web.app/products',
    githubUrl: 'https://github.com/NextGemTechnology/NextGemTechCompanyCode'
  }
];

export function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = `Projects | ${companyConfig.name}`;
    window.scrollTo(0, 0);

    publicService
      .getProjects()
      .then((res) => {
        if (res.projects && res.projects.length > 0) {
          setProjects(res.projects);
        } else {
          setProjects(defaultShowcaseProjects);
        }
      })
      .catch(() => {
        setProjects(defaultShowcaseProjects);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const formatExternalUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `https://${url}`;
  };

  const displayProjects = projects.length > 0 ? projects : defaultShowcaseProjects;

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
        ) : (
          <div className="projects">
            {displayProjects.map((project) => (
              <article key={project._id || project.title}>
                {project.imageUrl ? (
                  <img src={getAssetUrl(project.imageUrl)} alt={project.title} loading="lazy" />
                ) : (
                  <div className="project-placeholder-image" style={{
                    height: '180px',
                    background: 'var(--panel)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--line)'
                  }}>
                    <strong style={{ color: 'var(--primary)', fontSize: '18px' }}>{project.title}</strong>
                  </div>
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
