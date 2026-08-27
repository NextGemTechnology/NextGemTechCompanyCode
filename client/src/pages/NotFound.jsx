import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { companyConfig } from '../config/site.config.js';

export function NotFound() {
  useEffect(() => {
    document.title = `404 - Page Not Found | ${companyConfig.name}`;
  }, []);

  return (
    <section className="section container empty" style={{ margin: '80px auto' }}>
      <h1 style={{ fontSize: '72px', letterSpacing: '-2px', color: 'var(--purple)' }}>404</h1>
      <h2 style={{ margin: '10px 0 15px' }}>Page Not Found</h2>
      <p style={{ maxWidth: '480px', margin: '0 auto 25px' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn">
        <ArrowLeft size={16} /> Return to Homepage
      </Link>
    </section>
  );
}
