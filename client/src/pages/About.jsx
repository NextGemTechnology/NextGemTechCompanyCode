import React, { useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { companyConfig } from '../config/site.config.js';

export function About() {
  useEffect(() => {
    document.title = `About | ${companyConfig.name}`;
    window.scrollTo(0, 0);
  }, []);

  const corePillars = [
    'Scalable enterprise architecture',
    'Database and query performance tuning',
    'Secure Java Spring Boot & Node.js backend systems',
    'AI-powered workflow automation',
    'Remote-first global collaboration',
    'Customer-focused long-term delivery'
  ];

  return (
    <>
      <PageHeader
        eyebrow="About NEXTGEM"
        title="Precious solutions. Limitless future."
        text={companyConfig.desc}
      />

      <section className="section container split">
        <div className="logo-card">
          <img src="/nextgem-logo.jpg" alt="NEXTGEM Technology Logo" />
        </div>
        <div>
          <label>Our approach</label>
          <h2>Practical engineering with a performance mindset.</h2>
          <p>
            We work across modern web development, scalable backend systems, database architecture, AI integration, and DevOps. Our goal is to engineer software that excels in production today without making tomorrow's growth unnecessarily difficult or expensive.
          </p>
          <div className="checks">
            {corePillars.map((item) => (
              <span key={item}>
                <CheckCircle2 size={18} />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
