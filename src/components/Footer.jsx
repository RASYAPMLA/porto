import React from 'react';

function Footer() {
  return (
    <footer className="portfolio-footer">
      <div>© 2026 Faisal Rasya. Built with React, Router & Vite.</div>
      <div className="footer-right">
        <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
        <a href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
      </div>
    </footer>
  );
}

export default Footer;
