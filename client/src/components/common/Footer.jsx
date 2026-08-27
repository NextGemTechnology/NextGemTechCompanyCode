import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Github, CheckCircle2, AlertCircle } from 'lucide-react';
import { companyConfig } from '../../config/site.config.js';
import { publicService } from '../../services/public.service.js';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubscribe(e) {
    e.preventDefault();
    if (!email) return;

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await publicService.subscribeNewsletter(email);
      setStatus({ type: 'success', message: res.message || 'Subscribed successfully.' });
      setEmail('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Subscription failed. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer>
      <div className="container foot">
        <div>
          <div className="brand">
            <div className="brand-logo-wrapper">
              <img src="/nextgem-logo.jpg" alt="NEXTGEM-TECHNOLOGY Logo" width="44" height="44" />
            </div>
            <div>
              <b>NEXTGEM TECHNOLOGY</b>
              <small>{companyConfig.tagline}</small>
            </div>
          </div>
          <p>{companyConfig.desc}</p>
          <div className="social">
            <a
              href={companyConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="NEXTGEM LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <a
              href={companyConfig.github}
              target="_blank"
              rel="noreferrer"
              aria-label="NEXTGEM GitHub"
            >
              <Github size={17} />
            </a>
          </div>
        </div>

        <div>
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/services">Engineering Services</Link>
          <Link to="/products">HireMind-AI Platform</Link>
          <Link to="/projects">Client Projects</Link>
          <Link to="/careers">Remote Careers</Link>
          <Link to="/contact">Get in Touch</Link>
          <Link to="/admin">Admin Portal</Link>
        </div>

        <div>
          <h4>Governance & Trust</h4>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/cookies">Cookie Policy</Link>
          <Link to="/refund-policy">Refund Policy</Link>
          <Link to="/copyright">Copyright Notice</Link>
        </div>

        <div>
          <h4>Stay Updated</h4>
          <p>Occasional engineering breakthroughs, architecture patterns, and product updates.</p>
          <form className="newsletter" onSubmit={handleSubscribe}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
            />
            <button className="btn" disabled={submitting}>
              {submitting ? '...' : 'Subscribe'}
            </button>
          </form>
          {status.message && (
            <div className={status.type === 'success' ? 'ok-msg' : 'err-msg'} style={{ marginTop: '12px' }}>
              {status.type === 'success' ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
              {status.message}
            </div>
          )}
        </div>
      </div>

      <div className="container copyright">
        <div>
          &copy; {new Date().getFullYear()} {companyConfig.name}. All rights reserved.
        </div>
        <div>
          {companyConfig.location} &bull; {companyConfig.work}
        </div>
      </div>
    </footer>
  );
}
