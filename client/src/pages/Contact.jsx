import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { companyConfig } from '../config/site.config.js';
import { publicService } from '../services/public.service.js';

export function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    document.title = `Contact | ${companyConfig.name}`;
    window.scrollTo(0, 0);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await publicService.submitContact(formData);
      setStatus({ type: 'success', message: res.message || 'Your enquiry has been saved successfully.' });
      form.reset();
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to submit enquiry. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  const contactInfo = [
    { icon: Mail, label: 'Email Address', value: companyConfig.email, href: `mailto:${companyConfig.email}` },
    { icon: Phone, label: 'Direct Phone', value: companyConfig.phone, href: `tel:${companyConfig.phone}` },
    { icon: MapPin, label: 'Headquarters', value: `${companyConfig.location} (${companyConfig.work})`, href: null }
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Tell us what you want to build."
        text="Web application, enterprise backend system, database optimization, AI integration, or custom software — start the conversation with NEXTGEM."
      />

      <section className="section container split contact">
        <div>
          <h2>Get in touch.</h2>
          <p style={{ marginTop: '10px', marginBottom: '25px' }}>
            Have a project in mind, an architectural challenge, or a potential collaboration? Our engineering leadership responds to inquiries within 24 business hours.
          </p>

          {contactInfo.map((item) => {
            const Icon = item.icon;
            return (
              <div className="contact-line" key={item.label}>
                <div className="contact-line-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <small>{item.label}</small>
                  {item.href ? (
                    <a href={item.href}>
                      {item.value}
                    </a>
                  ) : (
                    <b>{item.value}</b>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          {status.message && (
            <div className={status.type === 'success' ? 'ok-msg' : 'err-msg'}>
              {status.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              {status.message}
            </div>
          )}

          <label>
            Your Full Name *
            <input name="name" required placeholder="e.g. Rahul Sharma" maxLength={100} />
          </label>

          <label>
            Business / Work Email *
            <input type="email" name="email" required placeholder="rahul@company.com" maxLength={150} />
          </label>

          <label>
            Phone / WhatsApp Number *
            <input name="phone" required placeholder="+91 9876543210" maxLength={25} />
          </label>

          <label>
            Company / Organization (Optional)
            <input name="company" placeholder="e.g. NextGen Enterprises Ltd." maxLength={150} />
          </label>

          <label>
            Subject / Inquiry Scope *
            <input name="subject" required placeholder="e.g. Enterprise Web Application Development" maxLength={200} />
          </label>

          <label>
            Project Details & Technical Goals *
            <textarea
              name="message"
              rows={5}
              required
              placeholder="Describe your technical requirements, expected deliverables, timeline, and tech preferences..."
              maxLength={5000}
            />
          </label>

          <label>
            Requirement Document / RFP (PDF, DOC, DOCX - Max 5MB, Optional)
            <input name="resume" type="file" accept=".pdf,.doc,.docx" />
          </label>

          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? 'Submitting...' : <><Send size={16} /> Send Inquiry</>}
          </button>
        </form>
      </section>
    </>
  );
}
