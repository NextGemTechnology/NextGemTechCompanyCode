import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Code2,
  Database,
  BrainCircuit,
  Gauge,
  Cpu,
  Layers,
  Zap,
  Globe
} from 'lucide-react';
import { companyConfig, servicesCatalog } from '../config/site.config.js';
import { publicService } from '../services/public.service.js';
import { getAssetUrl } from '../utils/helpers.js';

export function Home() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    document.title = `${companyConfig.name} | ${companyConfig.tagline}`;
    window.scrollTo(0, 0);

    publicService
      .getProjects()
      .then((res) => {
        if (res.projects) {
          setProjects(res.projects);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <label>
              <Sparkles size={13} />
              {companyConfig.tagline}
            </label>
            <h1>
              Build scalable.<br />
              <span>Optimize deeper.</span><br />
              Innovate faster.
            </h1>
            <p>{companyConfig.desc}</p>
            <div className="actions">
              <Link className="btn large" to="/services">
                Explore services <ArrowRight size={17} />
              </Link>
              <Link className="btn ghost large" to="/projects">
                View projects
              </Link>
            </div>
            <div className="trust">
              <ShieldCheck size={17} />
              <span>Enterprise Grade &bull; Secure Systems &bull; 99.9% Performance Mindset</span>
            </div>
          </div>

          <div className="logo-hero">
            <div className="logo-hero-card">
              <img src="/nextgem-logo.jpg" alt="NEXTGEM-TECHNOLOGY Brand Visual" />
              <div className="logo-hero-chips">
                <span><Cpu size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }} />Java Spring Boot</span>
                <span><Layers size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }} />React 18</span>
                <span><Zap size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }} />AI Agents</span>
                <span><Globe size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }} />Cloud DevOps</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container stats">
        {[
          ['2026', 'Founded'],
          ['Beta', 'HireMind-AI'],
          ['Remote', 'Distributed team'],
          ['Full Stack', 'End-to-end delivery']
        ].map(([stat, label]) => (
          <div key={label}>
            <b>{stat}</b>
            <span>{label}</span>
          </div>
        ))}
      </section>

      {/* Pillars Section */}
      <section className="section container">
        <label>What we solve</label>
        <h2>Engineering beyond basic development.</h2>
        <div className="features">
          <article>
            <div className="feature-icon-wrapper">
              <Code2 size={24} />
            </div>
            <h3>Application Engineering</h3>
            <p>Enterprise web applications, robust backend microservices and bespoke software built for maintainability and scale.</p>
          </article>
          <article>
            <div className="feature-icon-wrapper">
              <Database size={24} />
            </div>
            <h3>Database Performance</h3>
            <p>Schema design, intelligent indexing, query optimization and performance tuning for heavy data loads.</p>
          </article>
          <article>
            <div className="feature-icon-wrapper">
              <BrainCircuit size={24} />
            </div>
            <h3>AI Integration</h3>
            <p>LLMs, intelligent AI agents, and workflow automations integrated into practical business operations.</p>
          </article>
          <article>
            <div className="feature-icon-wrapper">
              <Gauge size={24} />
            </div>
            <h3>Scale & Reliability</h3>
            <p>Architectural decisions focused on high concurrency, cloud deployment, security, and low latency.</p>
          </article>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="section alt">
        <div className="container">
          <label>Services</label>
          <h2>From interface to infrastructure.</h2>
          <div className="cards">
            {servicesCatalog.slice(0, 6).map((s) => (
              <article key={s.title}>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
                <small>{s.tech}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Product: HireMind-AI */}
      <section className="section container product">
        <div>
          <label>Flagship Product</label>
          <h2>
            HireMind-<span>AI</span>
          </h2>
          <p>
            Our beta-stage AI-powered recruitment and HR platform, engineered with a robust Java Spring Boot backend and React + Vite frontend.
          </p>
          <Link className="btn" to="/products">
            Explore HireMind-AI <ArrowRight size={16} />
          </Link>
        </div>
        <div className="terminal">
          {[
            ['Frontend Architecture', 'React 18 + Modern Vite'],
            ['Backend Infrastructure', 'Java Spring Boot & JPA / Hibernate'],
            ['Cloud Architecture', 'Microservice-ready & Containerized'],
            ['Release Lifecycle', 'Beta Platform']
          ].map(([k, v]) => (
            <div key={k}>
              <small>{k}</small>
              <b>{v}</b>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Preview (if any published) */}
      {projects.length > 0 && (
        <section className="section alt">
          <div className="container">
            <label>Projects</label>
            <h2>Recently published work.</h2>
            <div className="projects">
              {projects.slice(0, 3).map((p) => (
                <article key={p._id}>
                  {p.imageUrl && (
                    <img src={getAssetUrl(p.imageUrl)} alt={p.title} />
                  )}
                  <div>
                    <small>{p.status}</small>
                    <h3>{p.title}</h3>
                    <p>{p.shortDescription}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
