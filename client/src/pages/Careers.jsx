import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, UploadCloud } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { companyConfig, careerRoles } from '../config/site.config.js';
import { publicService } from '../services/public.service.js';

export function Careers() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    document.title = `Careers | ${companyConfig.name}`;
    window.scrollTo(0, 0);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await publicService.submitApplication(formData);
      setStatus({ type: 'success', message: res.message || 'Application submitted successfully.' });
      form.reset();
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to submit application. Please check the form.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Careers & Internships"
        title="Build with NEXTGEM from anywhere."
        text="Our current opportunities are fully remote. Candidates must possess their own laptop/PC, stable high-speed Internet, and a strong passion for scalable engineering."
      />

      {/* Roles Grid */}
      <section className="section container career-cards">
        {careerRoles.map((role) => (
          <article key={role}>
            <small>Internship &bull; Remote</small>
            <h3>{role}</h3>
            <p>
              Basic coding knowledge, understanding of frontend/backend/database concepts, clean code principles, and how web layers communicate.
            </p>
          </article>
        ))}
      </section>

      {/* Application Form */}
      <section className="section alt">
        <div className="container split">
          <div>
            <label className="section-label">Apply Now</label>
            <h2>Internship & engineering opportunity application.</h2>
            <p>
              Opportunities may be paid or unpaid depending on the specific role, project scope, and terms communicated before onboarding.
            </p>
          </div>

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            {status.message && (
              <div className={status.type === 'success' ? 'ok-msg' : 'err-msg'}>
                {status.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                {status.message}
              </div>
            )}

            <label>
              Full Name *
              <input name="name" required placeholder="John Doe" maxLength={100} />
            </label>

            <label>
              Email Address *
              <input type="email" name="email" required placeholder="john@example.com" maxLength={150} />
            </label>

            <label>
              Phone / WhatsApp Number *
              <input name="phone" required placeholder="+91 9876543210" maxLength={25} />
            </label>

            <label>
              Role of Interest *
              <select name="role" required defaultValue="">
                <option value="" disabled>
                  Select role
                </option>
                {careerRoles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Application Statement / Why NEXTGEM? *
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Tell us about your background, projects, and what you want to achieve..."
                maxLength={3000}
              />
            </label>

            <label>
              Resume / CV (PDF, DOC, DOCX - Max 5MB) *
              <input name="resume" type="file" accept=".pdf,.doc,.docx" required />
            </label>

            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? 'Submitting Application...' : 'Submit Application'}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
