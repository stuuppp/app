import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Briefcase } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="logo-link">
          <div className="logo">
            <Briefcase className="logo-icon" />
            <span className="logo-text">TrouveTonJob</span>
          </div>
        </Link>

        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`main-nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'nav-link-active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Accueil
          </Link>
          <Link 
            to="/blog" 
            className={`nav-link ${isActive('/blog') ? 'nav-link-active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Blog
          </Link>
          <Link 
            to="/a-propos" 
            className={`nav-link ${isActive('/a-propos') ? 'nav-link-active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            À propos
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
