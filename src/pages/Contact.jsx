import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { getWhatsappLink, siteConfig } from '../data';

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    requirement: ''
  });

  const whatsappMessage = `Hi S4 Solar Solutions, my name is ${form.name || '________'} and I need a consultation for ${form.requirement || 'a solar project'} in ${form.city || 'my location'}.`;

  return (
    <section className="content-page">
      <SectionHeading
        eyebrow="Contact"
        title="Start the conversation"
        text="This contact page keeps the user one click away from WhatsApp while also collecting the basic project brief."
      />

      <div className="split-section contact-layout">
        <form className="copy-card contact-form">
          <div className="form-grid">
            <input placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </div>
          <textarea rows="5" placeholder="Project requirement" value={form.requirement} onChange={(e) => setForm({ ...form, requirement: e.target.value })} />
          <div className="hero-actions">
            <a className="primary-button" href={getWhatsappLink(whatsappMessage)} target="_blank" rel="noreferrer">
              Send on WhatsApp
            </a>
            <a className="secondary-button" href={`mailto:${siteConfig.email}`}>
              Email us
            </a>
          </div>
        </form>

        <aside className="copy-card accent-card">
          <h3>Office details</h3>
          <p>{siteConfig.address}</p>
          <p>{siteConfig.phone}</p>
          <p>{siteConfig.email}</p>
          <p>Best for rooftop solar, EPC, maintenance, and subsidy guidance from S4 Solar Solutions Pvt. Ltd.</p>
        </aside>
      </div>
    </section>
  );
}

export default Contact;
