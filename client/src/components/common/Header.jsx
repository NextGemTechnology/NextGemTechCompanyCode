import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { navLinks } from '../../config/site.config.js';
import { ThemeToggle } from './ThemeToggle.jsx';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header>
      <div className="container nav">
        <Link to="/" className="brand" aria-label="NEXTGEM-TECHNOLOGY Home">
          <div className="brand-logo-wrapper">
            <img src="/nextgem-logo.jpg" alt="NEXTGEM-TECHNOLOGY Logo" width="44" height="44" />
          </div>
          <div>
            <b>NEXTGEM</b>
            <small>TECHNOLOGY</small>
          </div>
        </Link>

        <button
          className="menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={isOpen ? 'open' : ''}>
          {navLinks.map((link) => (
            <NavLink
              end={link.path === '/'}
              key={link.path}
              to={link.path}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="nav-actions">
            <ThemeToggle />
            <Link to="/contact" className="btn small">
              Get in touch <ArrowRight size={14} />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
