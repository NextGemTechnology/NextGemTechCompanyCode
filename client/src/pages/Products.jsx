import React, { useEffect } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { companyConfig } from '../config/site.config.js';

export function Products() {
  useEffect(() => {
    document.title = `Products | ${companyConfig.name}`;
    window.scrollTo(0, 0);
  }, []);

  const features = [
    'Candidate job portal and resume workflows',
    'HR job posting, screening, and interview pipelines',
    'Role-based administrative security and access control',
    'Intelligent AI candidate parsing and summarization',
    'Java Spring Boot backend with enterprise REST APIs',
    'React + Vite high-performance web frontend'
  ];

  const specs = [
    ['Frontend', 'React + Vite + Modern CSS'],
    ['Backend', 'Java Spring Boot & JPA / Hibernate'],
    ['Architecture', 'Microservice-ready & Cloud native'],
    ['Product Status', 'Beta Release']
  ];

  return (
    <>
      <PageHeader
        eyebrow="Our Products"
        title="HireMind-AI"
        text="NEXTGEM-TECHNOLOGY's beta-stage recruitment and HR automation platform built with modern frontend and enterprise Java technologies."
      />

      <section className="section container split">
        <div>
          <label>HireMind-AI &bull; Beta</label>
          <h2>AI-assisted recruitment and talent workflows.</h2>
          <p>
            HireMind-AI is engineered for candidates, HR talent acquisition teams, and business leadership. The platform streamlines recruitment pipelines, application management, and AI-assisted candidate evaluation while continuing to evolve in beta.
          </p>
          <div className="checks">
            {features.map((item) => (
              <span key={item}>
                <CheckCircle2 size={18} />
                {item}
              </span>
            ))}
          </div>
          <div style={{ marginTop: '30px' }}>
            <Link to="/contact" className="btn">
              Request Demo / Inquire <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="terminal">
          {specs.map(([k, v]) => (
            <div key={k}>
              <small>{k}</small>
              <b>{v}</b>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
