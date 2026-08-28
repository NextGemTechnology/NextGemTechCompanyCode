import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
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
      setStatus({ type: 'success', message: res.message || 'Inquiry submitted successfully.' });
      form.reset();
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to submit inquiry. Please check your inputs.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Let's build software that lasts."
        text="Whether you have an upcoming web application, microservice project, or database optimization challenge, our team is ready to help."
      />

      <section className="section container split">
        <div>
          <label className="section-label">Direct Communication</label>
          <h2>Discuss your project requirement with us.</h2>

          <div className="contact-info">
            <div>
              <Mail size={18} />
              <span>
                <strong>Email Us:</strong> <a href={`mailto:${companyConfig.email}`}>{companyConfig.email}</a>
              </span>
            </div>
            <div>
              <MapPin size={18} />
              <span>
                <strong>Location:</strong> {companyConfig.location}
              </span>
            </div>
            <div>
              <Clock size={18} />
              <span>
                <strong>Working Model:</strong> {companyConfig.work}
              </span>
            </div>
          </div>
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
            <input name="name" required placeholder="Jane Smith" maxLength={100} />
          </label>

          <label>
            Work Email Address *
            <input type="email" name="email" required placeholder="jane@company.com" maxLength={150} />
          </label>

          <label>
            Phone / WhatsApp Number *
            <input name="phone" required placeholder="+91 9876543210" maxLength={25} />
          </label>

          <label>
            Company / Organization (Optional)
            <input name="company" placeholder="Acme Software Inc." maxLength={100} />
          </label>

          <label>
            Project Subject / Topic *
            <input name="subject" required placeholder="Web Application Development & Cloud Deployment" maxLength={150} />
          </label>

          <label>
            Project Details / Message *
            <textarea
              name="message"
              rows={5}
              required
              placeholder="Describe your goals, tech stack preferences, timeline, and requirements..."
              maxLength={3000}
            />
          </label>

          <label>
            Optional Project Requirements Document (PDF, DOC, DOCX - Max 5MB)
            <input name="attachment" type="file" accept=".pdf,.doc,.docx" />
          </label>

          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
          </button>
        </form>
      </section>
    </>
  );
}
