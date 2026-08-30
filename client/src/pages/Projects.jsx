import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Github, ExternalLink, Hotel, Plane, Bus, Train, ShieldCheck, CreditCard, Sparkles, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { LoadingSpinner } from '../components/common/LoadingSpinner.jsx';
import { companyConfig } from '../config/site.config.js';
import { publicService } from '../services/public.service.js';
import { getAssetUrl } from '../utils/helpers.js';

const defaultShowcaseProjects = [
  {
    _id: 'flagship-worldtours',
    title: 'WorldTours - Travel & Hospitality Platform',
    shortDescription: 'Completed multi-modal travel platform for booking Hotels, Flights, Buses, and Trains with seamless Razorpay payment integration.',
    description: 'WorldTours (worldtours.com) is an enterprise travel booking web application engineered and owned by NEXTGEM-TECHNOLOGY. Features multi-service search, interactive booking engines, real-time availability, and instant Razorpay checkout.',
    status: 'Available',
    technologies: ['React', 'Razorpay Payment Gateway', 'JavaScript', 'REST APIs', 'Firebase Hosting', 'Responsive UI'],
    liveUrl: 'https://worldtours-app.web.app',
    githubUrl: 'https://github.com/NextGemTechnology/NextGemTechCompanyCode'
  },
  {
    _id: 'flagship-hiremind-ai',
    title: 'HireMind-AI Enterprise Suite',
    shortDescription: 'AI-driven candidate screening, automated recruitment pipelines, and enterprise HR workflow platform.',
    description: 'HireMind-AI is NEXTGEM TECHNOLOGY talent acquisition platform built with Java Spring Boot microservices, React web frontend, and intelligent AI candidate summarization.',
    status: 'Available',
    technologies: ['React 18', 'Vite', 'Java Spring Boot', 'Node.js', 'MongoDB', 'Docker', 'AI Agents'],
    liveUrl: 'https://nextgem-technology.web.app/products',
    githubUrl: 'https://github.com/NextGemTechnology/NextGemTechCompanyCode'
  }
];

export function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = `Projects & Portfolio | ${companyConfig.name}`;
    window.scrollTo(0, 0);

    publicService
      .getProjects()
      .then((res) => {
        if (res.projects && res.projects.length > 0) {
          // Put WorldTours first if present or merge
          const hasWorldTours = res.projects.some(p => p.liveUrl && p.liveUrl.includes('worldtours'));
          if (!hasWorldTours) {
            setProjects([defaultShowcaseProjects[0], ...res.projects]);
          } else {
            setProjects(res.projects);
          }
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
        eyebrow="Portfolio & Completed Products"
        title="Engineering work published by NEXTGEM."
        text="Explore completed, production-ready applications and software platforms developed, copyrighted, and published by NEXTGEM-TECHNOLOGY."
      />

      {/* Featured Projects Grid */}
      <section className="section container">
        <label className="section-label">Live Deployments</label>
        <h2>Available Software & Web Applications</h2>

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
                    background: 'linear-gradient(135deg, var(--panel) 0%, var(--bg2) 100%)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--line)',
                    padding: '20px',
                    textAlign: 'center'
                  }}>
                    <span className="badge status-production" style={{ marginBottom: '10px' }}>
                      {project.status || 'Available'}
                    </span>
                    <strong style={{ color: 'var(--primary)', fontSize: '18px' }}>{project.title}</strong>
                  </div>
                )}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span className="badge status-production">{project.status || 'Available'}</span>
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
                      <a
                        href={formatExternalUrl(project.liveUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn small"
                      >
                        Launch Application <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <a href="/contact" className="btn small">
                        Inquire About Project <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={formatExternalUrl(project.githubUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn ghost small"
                      >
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

      {/* IN-DEPTH APP OVERVIEW SECTION: WorldTours Travel Platform */}
      <section className="section alt">
        <div className="container">
          <label className="section-label">Featured Application Architecture & Capabilities</label>
          <h2>WorldTours Platform: App Overview & What It Does</h2>
          <p style={{ maxWidth: '820px', marginBottom: '40px', fontSize: '16px', color: 'var(--text-secondary)' }}>
            <strong>WorldTours (worldtours-app.web.app)</strong> is a multi-modal travel and hospitality web platform engineered with a focus on speed, responsive design, and frictionless booking experiences across diverse travel verticals.
          </p>

          <div className="cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <div className="feature-icon-wrapper" style={{ padding: '10px', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-md)' }}>
                  <Hotel size={24} color="var(--primary)" />
                </div>
                <h3 style={{ margin: 0 }}>Hotels Booking Engine</h3>
              </div>
              <p>
                Enables travelers to browse, filter, and reserve hotels and accommodations globally. Supports location-based search, room tiers, guest counts, pricing breakdowns, and instant availability confirmation.
              </p>
              <small>Hotels &bull; Resorts &bull; Homestays</small>
            </article>

            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <div className="feature-icon-wrapper" style={{ padding: '10px', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-md)' }}>
                  <Plane size={24} color="var(--primary)" />
                </div>
                <h3 style={{ margin: 0 }}>Flights Reservation Engine</h3>
              </div>
              <p>
                Multi-carrier domestic and international flight search with real-time fares, one-way and round-trip options, cabin class preferences, departure timing filters, and passenger detail handling.
              </p>
              <small>Domestic &bull; International &bull; Multi-Class</small>
            </article>

            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <div className="feature-icon-wrapper" style={{ padding: '10px', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-md)' }}>
                  <Bus size={24} color="var(--primary)" />
                </div>
                <h3 style={{ margin: 0 }}>Buses & Transit Network</h3>
              </div>
              <p>
                Inter-city bus booking system with route selection, seat layout pickers (sleeper, semi-sleeper, AC), pickup/drop point filters, operator ratings, and instant ticket generation.
              </p>
              <small>Inter-City &bull; Sleeper &bull; Luxury Volvos</small>
            </article>

            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <div className="feature-icon-wrapper" style={{ padding: '10px', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-md)' }}>
                  <Train size={24} color="var(--primary)" />
                </div>
                <h3 style={{ margin: 0 }}>Trains & Rail Ticketing</h3>
              </div>
              <p>
                Rail timetable lookup and booking workflow across major railway corridors, offering quota selection, berth preferences, schedule tracking, and seamless digital travel itineraries.
              </p>
              <small>Express &bull; Superfast &bull; Berth Choice</small>
            </article>

            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <div className="feature-icon-wrapper" style={{ padding: '10px', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-md)' }}>
                  <CreditCard size={24} color="var(--primary)" />
                </div>
                <h3 style={{ margin: 0 }}>Razorpay Secure Checkout</h3>
              </div>
              <p>
                Integrated with Razorpay Payment Gateway (<code style={{ color: 'var(--gold)' }}>checkout.js</code>) supporting instant multi-channel payments: UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and Digital Wallets with automated verification.
              </p>
              <small>UPI &bull; Cards &bull; NetBanking &bull; Instant Confirmation</small>
            </article>

            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <div className="feature-icon-wrapper" style={{ padding: '10px', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-md)' }}>
                  <ShieldCheck size={24} color="var(--primary)" />
                </div>
                <h3 style={{ margin: 0 }}>Intellectual Property & Copyright</h3>
              </div>
              <p>
                WorldTours is the copyrighted intellectual property of NEXTGEM-TECHNOLOGY. All underlying architectures, UI components, booking algorithms, and workflows are protected under company rights and copyright notice.
              </p>
              <small>&copy; {new Date().getFullYear()} NEXTGEM-TECHNOLOGY</small>
            </article>
          </div>

          <div style={{ marginTop: '40px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a
              href="https://worldtours-app.web.app"
              target="_blank"
              rel="noreferrer"
              className="btn large"
            >
              Open Live WorldTours App <ArrowUpRight size={16} />
            </a>
            <a
              href="/contact"
              className="btn ghost large"
            >
              Inquire About Custom Development
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
