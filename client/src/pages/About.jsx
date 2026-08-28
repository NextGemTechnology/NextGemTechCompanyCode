import React, { useEffect } from 'react';
import { CheckCircle2, ShieldCheck, Target, Users, Zap } from 'lucide-react';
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
          <label className="section-label">Engineering Methodology</label>
          <h2>Practical development with a performance mindset.</h2>
          <p>
            We specialize in web development, scalable backend microservices, database performance tuning, AI integration, and Cloud DevOps. Our goal is to engineer software that excels in production today without making future growth difficult or expensive.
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
