import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Mail, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <Briefcase className="footer-logo-icon" />
              <span className="footer-logo-text">TrouveTonJob</span>
            </div>
            <p className="footer-description">
              Des conseils pratiques et des stratégies éprouvées pour accélérer votre recherche d'emploi.
            </p>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Navigation</h3>
            <ul className="footer-links">
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/a-propos">À propos</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Contact</h3>
            <div className="footer-contact">
              <a href="mailto:contact@trouvetonjob.com" className="footer-contact-item">
                <Mail size={18} />
                <span>contact@trouvetonjob.com</span>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Suivez-nous</h3>
            <div className="footer-social">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <Linkedin size={22} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
                <Twitter size={22} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} TrouveTonJob. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
