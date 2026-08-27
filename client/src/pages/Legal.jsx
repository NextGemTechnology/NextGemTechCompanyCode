import React, { useEffect } from 'react';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { companyConfig, legalConfig } from '../config/site.config.js';

export function Legal({ type }) {
  const current = legalConfig[type] || legalConfig.privacy;

  useEffect(() => {
    document.title = `${current.title} | ${companyConfig.name}`;
    window.scrollTo(0, 0);
  }, [type, current.title]);

  return (
    <>
      <PageHeader
        eyebrow="Legal Information"
        title={current.title}
        text={current.desc}
      />

      <section className="section container legal">
        <h2>{current.title}</h2>
        <p>{current.content}</p>

        <div className="legal-note">
          <b>Notice:</b> This document provides operational terms and business policies for NEXTGEM-TECHNOLOGY. For binding corporate agreements, terms are customized in formal statements of work (SOWs) and reviewed by legal counsel.
        </div>
      </section>
    </>
  );
}
