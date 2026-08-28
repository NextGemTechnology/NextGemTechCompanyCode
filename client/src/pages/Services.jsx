import React, { useEffect } from 'react';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { companyConfig, servicesCatalog } from '../config/site.config.js';

export function Services() {
  useEffect(() => {
    document.title = `Services | ${companyConfig.name}`;
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Capabilities & Services"
        title="Software engineering from application to database."
        text="Modern React frontend systems, AI agent integrations, robust backend microservices, database performance tuning, and containerized cloud deployment."
      />

      <section className="section container cards">
        {servicesCatalog.map((service) => (
          <article key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <small>{service.tech}</small>
          </article>
        ))}
      </section>
    </>
  );
}
