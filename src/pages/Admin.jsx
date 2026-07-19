import React from 'react';
import { useState } from 'react';
import PortfolioAdmin from '../components/PortfolioAdmin';
import SectionHeading from '../components/SectionHeading';
import { adminAuthKey, siteConfig } from '../data';

function Admin() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(() => localStorage.getItem(adminAuthKey) === 'true');
  const [notice, setNotice] = useState('');

  const unlock = () => {
    if (password.trim() === siteConfig.adminPassword) {
      localStorage.setItem(adminAuthKey, 'true');
      setAuthenticated(true);
      setNotice('Dashboard unlocked.');
    } else {
      setNotice('Incorrect password. Use the configured admin password.');
    }
  };

  const lock = () => {
    localStorage.removeItem(adminAuthKey);
    setAuthenticated(false);
    setNotice('Dashboard locked.');
    setPassword('');
  };

  return (
    <section className="content-page">
      <SectionHeading
        eyebrow="Admin"
        title="Portfolio dashboard"
        text="Log in here to manage portfolio entries. Visitors will only see the public showcase."
      />
      {!authenticated ? (
        <section className="admin-card">
          <h3>Dashboard login</h3>
          <p>Enter the admin password to open the portfolio manager.</p>
          <div className="admin-login">
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter admin password"
            />
            <button className="primary-button" type="button" onClick={unlock}>
              Login
            </button>
          </div>
          {notice ? <p className="notice">{notice}</p> : null}
        </section>
      ) : (
        <>
          <div className="admin-toolbar">
            <button className="secondary-button" type="button" onClick={lock}>
              Logout
            </button>
          </div>
          <PortfolioAdmin />
        </>
      )}
    </section>
  );
}

export default Admin;
