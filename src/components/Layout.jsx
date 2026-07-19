import React from 'react';
import Header from './Header';
import Footer from './Footer';
import FloatingActions from './FloatingActions';

function Layout({ children }) {
  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Header />
      <main className="site-main">{children}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default Layout;
