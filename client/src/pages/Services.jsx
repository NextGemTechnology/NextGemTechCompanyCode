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
        eyebrow="Our Services"
        title="Software engineering from application to database."
        text="Modern frontend development, AI integration, robust backend systems, database performance tuning and automated cloud deployment."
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
