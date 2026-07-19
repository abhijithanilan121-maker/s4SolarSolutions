import React from 'react';
import { Link } from 'react-router-dom';
import { getWhatsappLink, locations, siteConfig } from '../data';
import logo from '../assets/Soloar Logo copy_page-0002.png';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">
            <img className="footer-brand-logo" src={logo} alt="" aria-hidden="true" />
            <span>{siteConfig.name}</span>
          </div>
          <p>{siteConfig.description}</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <div className="footer-links">
            <Link to="/services">Services</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/resources">Resources</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h4>Coverage</h4>
          <p>{locations.slice(0, 6).join(' · ')}</p>
        </div>
        <div>
          <h4>Contact</h4>
          <p>{siteConfig.address}</p>
          <p>{siteConfig.email}</p>
          <a href={getWhatsappLink('Hi S4 Solar Solutions, I would like to talk about a rooftop solar project.')} target="_blank" rel="noreferrer">
            Start on WhatsApp
          </a>
        </div>
      </div>
      <div className="footer-bar">
        <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
        <Link to="/admin">Portfolio Admin</Link>
      </div>
    </footer>
  );
}

export default Footer;
