import React from 'react';
import { Link } from 'react-router-dom';
import { getCallLink, getWhatsappLink } from '../data';

function FloatingActions() {
  return (
    <div className="floating-actions" aria-label="Quick contact actions">
      <a
        className="floating-action floating-action-whatsapp"
        href={getWhatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 2.5A9.5 9.5 0 0 0 4.2 17.4L3 21l3.7-1.1A9.5 9.5 0 1 0 12 2.5Zm0 17.2a7.6 7.6 0 0 1-3.9-1l-.3-.2-2.2.7.7-2.1-.2-.3a7.6 7.6 0 1 1 5.9 2.9Zm4.4-5.8c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.7-1-.6-.5-1-1.2-1.1-1.4-.1-.2 0-.4.1-.5l.4-.5c.1-.2.1-.3.2-.5 0-.2 0-.3-.1-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.8.6.2 1 .4 1.3.5.5.2 1 .2 1.4.1.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1-.1-.1-.2-.1-.4-.2Z" />
        </svg>
        <span className="floating-action-label">WhatsApp</span>
      </a>

      <a
        className="floating-action floating-action-call"
        href={getCallLink()}
        aria-label="Call us"
        title="Call"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M6.6 10.8a15.8 15.8 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.7 3.8.7.6 0 1 .4 1 1v3.5c0 .6-.4 1-1 1A19.8 19.8 0 0 1 2.2 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.7 3.8.1.4 0 .8-.2 1.1l-2.2 1.9Z" />
        </svg>
        <span className="floating-action-label">Call Us</span>
      </a>

      <Link className="floating-action floating-action-contact" to="/contact" aria-label="Enquiry now" title="Enquiry Now">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2h11A2.5 2.5 0 0 1 20 4.5v9a2.5 2.5 0 0 1-2.5 2.5H11l-4.9 4.2A1 1 0 0 1 5.5 20V16H6.5A2.5 2.5 0 0 1 4 13.5v-9Zm5 2a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2H9Zm0 4a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2H9Z" />
        </svg>
        <span className="floating-action-label">Enquiry Now</span>
      </Link>
    </div>
  );
}

export default FloatingActions;
