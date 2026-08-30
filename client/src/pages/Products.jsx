import React, { useEffect } from 'react';
import { CheckCircle2, ArrowRight, ArrowUpRight, Hotel, Plane, Bus, Train, CreditCard, ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { companyConfig } from '../config/site.config.js';

export function Products() {
  useEffect(() => {
    document.title = `Products | ${companyConfig.name}`;
    window.scrollTo(0, 0);
  }, []);

  const worldToursFeatures = [
    'Hotels & Accommodations search, room comparison, and real-time reservation',
    'Domestic and International flights booking engine with multi-class filters',
    'Inter-city bus ticketing with seat layout selection and boarding points',
    'Railway train timetable tracking, class quota, and ticket booking',
    'Integrated Razorpay Payment Gateway (checkout.js) for instant secure payments',
    'Mobile-first responsive React architecture hosted on Google Firebase Cloud',
    'Multi-mode search with location auto-suggestions and instant pricing breakdown',
    'End-to-end booking confirmation with digital itinerary records'
  ];

  const worldToursSpecs = [
    ['Product Status', 'Available & Live in Production'],
    ['Live Application URL', 'https://worldtours-app.web.app'],
    ['Frontend Architecture', 'React + Modern CSS & Responsive Tokens'],
    ['Payment Gateway', 'Integrated Razorpay SDK (checkout.js)'],
    ['Cloud Infrastructure', 'Google Firebase Cloud Hosting'],
    ['Proprietary Rights', 'Copyrighted & Owned by NEXTGEM-TECHNOLOGY']
  ];

  const hireMindFeatures = [
    'Candidate job portal and resume management workflows',
    'HR job posting, screening, and interview pipelines',
    'Role-based administrative security and access control',
    'Intelligent AI candidate parsing and summarization',
    'Java Spring Boot backend with enterprise REST APIs',
    'React + Vite high-performance web frontend'
  ];

  return (
    <>
      <PageHeader
        eyebrow="Proprietary Products"
        title="Software products engineered by NEXTGEM."
        text="Discover production-ready, fully deployed digital platforms developed, copyrighted, and maintained by NEXTGEM-TECHNOLOGY."
      />

      {/* FLAGSHIP COMPLETED PRODUCT: WorldTours Travel Platform */}
      <section className="section container">
        <div className="split" style={{ alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <span className="badge status-production">Available &bull; Live in Production</span>
            </div>
            <h2 style={{ marginTop: '6px', marginBottom: '16px' }}>
              WorldTours &bull; <span>Travel & Hospitality Platform</span>
            </h2>
            <p style={{ fontSize: '16px', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
              <strong>WorldTours (worldtours-app.web.app)</strong> is a full-featured, multi-service travel booking application. It empowers travelers to seamlessly discover, plan, and purchase hotels, flights, bus tickets, and train journeys through a unified, blazing-fast web portal.
            </p>

            <div className="checks">
              {worldToursFeatures.map((item) => (
                <span key={item}>
                  <CheckCircle2 size={18} />
                  {item}
                </span>
              ))}
            </div>

            <div style={{ marginTop: '34px', display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <a
                href="https://worldtours-app.web.app"
                target="_blank"
                rel="noreferrer"
                className="btn large"
              >
                Launch WorldTours App <ArrowUpRight size={17} />
              </a>
              <Link to="/contact" className="btn ghost large">
                Inquire About Platform
              </Link>
            </div>
          </div>

          <div className="terminal" style={{ marginTop: '10px' }}>
            <div style={{ paddingBottom: '14px', borderBottom: '1px solid var(--line)', marginBottom: '14px' }}>
              <small style={{ color: 'var(--primary)', fontWeight: 'bold' }}>SYSTEM SPECIFICATION</small>
              <h3 style={{ margin: '4px 0 0', fontSize: '16px' }}>WorldTours Travel Platform</h3>
            </div>
            {worldToursSpecs.map(([k, v]) => (
              <div key={k}>
                <small>{k}</small>
                <b>
                  {k.includes('URL') ? (
                    <a href={v} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                      {v} <ExternalLink size={12} style={{ display: 'inline' }} />
                    </a>
                  ) : (
                    v
                  )}
                </b>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED OVERVIEW SECTION: What the App Does */}
      <section className="section alt">
        <div className="container">
          <label className="section-label">Application Deep Dive</label>
          <h2>Overview: What WorldTours Does</h2>
          <p style={{ maxWidth: '800px', fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '35px' }}>
            WorldTours is engineered to address the entire traveler lifecycle—from initial inspiration and multi-modal comparison to transaction and departure.
          </p>

          <div className="cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <Hotel size={22} color="var(--primary)" />
                <h3 style={{ margin: 0 }}>1. Hotel & Accommodation Booking</h3>
              </div>
              <p>
                Browse hotels, resorts, and stays with real-time room inventories, price ranges, guest selection, and amenities checklists.
              </p>
              <small>Hotels &bull; City Stays &bull; Resorts</small>
            </article>

            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <Plane size={22} color="var(--primary)" />
                <h3 style={{ margin: 0 }}>2. Airline Flights Engine</h3>
              </div>
              <p>
                Search and compare domestic & international airline itineraries, view cabin class fares (Economy, Business), and review baggage policies.
              </p>
              <small>Domestic &bull; International &bull; Multi-Route</small>
            </article>

            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <Bus size={22} color="var(--primary)" />
                <h3 style={{ margin: 0 }}>3. Bus & Inter-City Transit</h3>
              </div>
              <p>
                Access thousands of inter-city bus operators, pick sleeper or seater berths, select convenient boarding points, and receive digital tickets.
              </p>
              <small>AC Buses &bull; Luxury Volvos &bull; Sleeper</small>
            </article>

            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <Train size={22} color="var(--primary)" />
                <h3 style={{ margin: 0 }}>4. Train Schedules & Booking</h3>
              </div>
              <p>
                Look up major railway train routes, travel times, quota classes (1A, 2A, 3A, SL), and easily reserve railway connections.
              </p>
              <small>Railway Schedules &bull; Express Trains</small>
            </article>

            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <CreditCard size={22} color="var(--primary)" />
                <h3 style={{ margin: 0 }}>5. Razorpay Integrated Checkout</h3>
              </div>
              <p>
                Integrated with Razorpay API allowing users to pay instantly using UPI, Credit Cards, Debit Cards, and Net Banking with instant receipts.
              </p>
              <small>Razorpay SDK &bull; Instant Confirmation</small>
            </article>

            <article>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <ShieldCheck size={22} color="var(--primary)" />
                <h3 style={{ margin: 0 }}>6. Proprietary Ownership</h3>
              </div>
              <p>
                The WorldTours application code, booking architecture, and assets are the proprietary copyrighted software of NEXTGEM-TECHNOLOGY.
              </p>
              <small>&copy; {new Date().getFullYear()} NEXTGEM-TECHNOLOGY</small>
            </article>
          </div>
        </div>
      </section>

      {/* SECONDARY ENTERPRISE SUITE: HireMind-AI */}
      <section className="section container">
        <div className="split">
          <div>
            <label className="section-label">Enterprise HR Automation</label>
            <h2>HireMind-AI Platform</h2>
            <p>
              HireMind-AI is engineered for recruitment talent acquisition and HR leadership. Streamlines recruitment pipelines, application parsing, and candidate screening with an enterprise Java Spring Boot backend and React web client.
            </p>
            <div className="checks">
              {hireMindFeatures.map((item) => (
                <span key={item}>
                  <CheckCircle2 size={18} />
                  {item}
                </span>
              ))}
            </div>
            <div style={{ marginTop: '30px' }}>
              <Link to="/contact" className="btn">
                Inquire About HireMind-AI <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="terminal">
            {[
              ['Frontend Stack', 'React 18 + Vite + Modern CSS'],
              ['Backend Infrastructure', 'Java Spring Boot & JPA / Hibernate'],
              ['Database Layer', 'Enterprise MySQL & MongoDB'],
              ['Architecture', 'Microservice-Ready & Containerized']
            ].map(([k, v]) => (
              <div key={k}>
                <small>{k}</small>
                <b>{v}</b>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
