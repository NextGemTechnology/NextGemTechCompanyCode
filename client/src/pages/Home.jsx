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
  Globe,
  Terminal,
  CheckCircle2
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
            <label className="hero-eyebrow">
              <Sparkles size={13} />
              <span>{companyConfig.tagline}</span>
            </label>
            <h1>
              Build scalable.<br />
              <span>Optimize deeper.</span><br />
              Innovate faster.
            </h1>
            <p>{companyConfig.desc}</p>
            <div className="actions">
              <Link className="btn large" to="/services">
                Explore engineering services <ArrowRight size={17} />
              </Link>
              <Link className="btn ghost large" to="/projects">
                View client portfolio
              </Link>
            </div>
            <div className="trust">
              <ShieldCheck size={17} />
              <span>Enterprise Grade &bull; Secure Systems &bull; 99.9% Performance SLA</span>
            </div>
          </div>

          <div className="logo-hero">
            <div className="logo-hero-card">
              <img src="/nextgem-logo.jpg" alt="NEXTGEM-TECHNOLOGY Brand Visual" />
              <div className="logo-hero-chips">
                <span><Cpu size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }} />Java Spring Boot</span>
                <span><Layers size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }} />React 18 & Vite</span>
                <span><Zap size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }} />AI Agents</span>
                <span><Globe size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }} />Cloud DevOps</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Ribbon */}
      <section className="container stats">
        {[
          ['Live', 'WorldTours Platform'],
          ['2026', 'Founded & Launched'],
          ['100%', 'Remote & Distributed'],
          ['Full Stack', 'End-to-End Delivery']
        ].map(([stat, label]) => (
          <div key={label}>
            <b>{stat}</b>
            <span>{label}</span>
          </div>
        ))}
      </section>

      {/* Engineering Pillars Section */}
      <section className="section container">
        <label className="section-label">Engineering Pillars</label>
        <h2>Built for stability, performance, and long-term scale.</h2>
        <div className="features">
          <article>
            <div className="feature-icon-wrapper">
              <Code2 size={24} />
            </div>
            <h3>Enterprise App Engineering</h3>
            <p>Modern React 18 web applications, robust Node & Spring Boot microservices engineered for maintainability and speed.</p>
          </article>
          <article>
            <div className="feature-icon-wrapper">
              <Database size={24} />
            </div>
            <h3>Database & Query Performance</h3>
            <p>Schema design, index tuning, concurrency control and query optimization for high-throughput MongoDB & SQL workloads.</p>
          </article>
          <article>
            <div className="feature-icon-wrapper">
              <BrainCircuit size={24} />
            </div>
            <h3>Intelligent AI Integration</h3>
            <p>LLM orchestration, autonomous AI agents, and practical workflow automation integrated seamlessly into core platforms.</p>
          </article>
          <article>
            <div className="feature-icon-wrapper">
              <Gauge size={24} />
            </div>
            <h3>Reliability & Cloud DevOps</h3>
            <p>Containerized deployments, zero-downtime architecture, security hardening, and low-latency global delivery.</p>
          </article>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="section alt">
        <div className="container">
          <label className="section-label">Capabilities</label>
          <h2>From user interface to backend infrastructure.</h2>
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

      {/* Flagship Product: WorldTours */}
      <section className="section container product">
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span className="badge status-production">Available &bull; Live in Production</span>
          </div>
          <h2>
            WorldTours &bull; <span>Travel Platform</span>
          </h2>
          <p>
            Our completed online travel and hospitality platform engineered by NEXTGEM-TECHNOLOGY. Book Hotels, Flights, Buses, and Trains with seamless Razorpay payment gateway checkout.
          </p>
          <div style={{ marginTop: '20px', marginBottom: '25px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              className="btn"
              href="https://worldtours-app.web.app"
              target="_blank"
              rel="noreferrer"
            >
              Launch WorldTours App &rarr;
            </a>
            <Link className="btn ghost" to="/products">
              View Product Overview
            </Link>
          </div>
        </div>
        <div className="terminal">
          {[
            ['Platform Status', 'Available & Live in Production'],
            ['Live Domain', 'worldtours-app.web.app'],
            ['Payment Gateway', 'Integrated Razorpay SDK (checkout.js)'],
            ['Booking Verticals', 'Hotels, Flights, Buses, Trains'],
            ['Ownership & Rights', 'Copyrighted by NEXTGEM-TECHNOLOGY']
          ].map(([k, v]) => (
            <div key={k}>
              <small>{k}</small>
              <b>{v}</b>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Preview (if published) */}
      {projects.length > 0 && (
        <section className="section alt">
          <div className="container">
            <label className="section-label">Client Portfolio</label>
            <h2>Recently published engineering projects.</h2>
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
