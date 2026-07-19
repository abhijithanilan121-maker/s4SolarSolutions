import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { getWhatsappLink } from '../data';
import logo from '../assets/Soloar Logo copy_page-0002.png';

const navItems = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Portfolio', '/portfolio'],
  ['Testimonials', '/testimonials'],
  ['Resources', '/resources'],
  ['Locations', '/locations'],
  ['Careers', '/careers'],
  ['Contact', '/contact']
];

function Header() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const updateHeaderState = () => {
      if (location.pathname !== '/') {
        setIsScrolled(true);
        return;
      }

      const hero = document.querySelector('.home-hero');
      if (!hero) {
        setIsScrolled(window.scrollY > 96);
        return;
      }

      setIsScrolled(hero.getBoundingClientRect().bottom <= 100);
    };

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    window.addEventListener('resize', updateHeaderState);

    return () => {
      window.removeEventListener('scroll', updateHeaderState);
      window.removeEventListener('resize', updateHeaderState);
    };
  }, [location.pathname]);

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <Link className="brand brand-logo-link" to="/" onClick={() => setOpen(false)} aria-label="S4 Solar Solutions Pvt. Ltd. home">
          <img className="brand-logo" src={logo} alt="S4 Solar Solutions Pvt. Ltd. logo" />
        </Link>

        <button className="menu-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
          <span />
          <span />
          <span />
        </button>

        <nav className={`site-nav ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          <a className="mobile-nav-cta" href={getWhatsappLink()} target="_blank" rel="noreferrer">
            WhatsApp Us
          </a>
          {navItems.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              end={path === '/'}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <a className="cta-button" href={getWhatsappLink()} target="_blank" rel="noreferrer">
          WhatsApp Us
        </a>
      </div>
    </header>
  );
}

export default Header;


