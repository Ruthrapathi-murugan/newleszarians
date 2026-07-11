function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand-block">
        <p className="footer-kicker">Leszarians Bioresearch</p>
        <h2>Science-led solutions with agility and integrity.</h2>
        <p className="footer-copy">Supporting clinical research, bioresearch operations, and innovation-driven healthcare programs.</p>
        <p className="footer-copyright">© 2026 Leszarians Bioresearch Pvt Ltd. All rights reserved.</p>
      </div>

      <div className="footer-panel">
        <div className="footer-column">
          <span>Connect</span>
          <div className="footer-links">
            <a href="https://www.facebook.com/leszarians/" target="_blank" rel="noreferrer" aria-label="Leszarians Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" className="footer-icon" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12.07C22 6.49 17.52 2 12 2S2 6.49 2 12.07c0 5 3.66 9.12 8.44 9.97v-7.05H7.9v-2.92h2.54V9.84c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.92h-2.34V22c4.78-.85 8.44-4.96 8.44-9.93Z" />
              </svg>
              Facebook
            </a>
            <a href="https://www.linkedin.com/company/7108778/admin/dashboard/" target="_blank" rel="noreferrer" aria-label="Leszarians LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" className="footer-icon" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.45 20.45h-3.6v-5.56c0-1.33-.03-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95v5.66h-3.6V9h3.46v1.56h.05c.48-.9 1.65-1.85 3.4-1.85 3.64 0 4.31 2.4 4.31 5.52v6.78ZM6.34 7.43a2.09 2.09 0 1 1 0-4.18 2.09 2.09 0 0 1 0 4.18ZM4.54 20.45h3.6V9h-3.6v11.45ZM22 2H2v20h20V2Z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>

        <a className="footer-credit" href="https://www.ruthradigitalsolutions.com" target="_blank" rel="noreferrer">
          Created by Ruthra Digital Solutions
        </a>
      </div>
    </footer>
  );
}

export default Footer;
