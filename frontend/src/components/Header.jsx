import React, { useState } from 'react';
import { Globe } from 'lucide-react';
import { languages } from '../mockData';

export const Header = ({ currentLanguage, onLanguageChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="dark-header">
      <div className="dark-logo-container">
        <h1 className="logo-text">NEXATECH</h1>
      </div>

      {/* Desktop Navigation */}
      <nav className="dark-nav desktop-nav">
        <button onClick={() => scrollToSection('services')} className="dark-nav-link">
          Services
        </button>
        <button onClick={() => scrollToSection('about')} className="dark-nav-link">
          About
        </button>
        <button onClick={() => scrollToSection('contact')} className="dark-nav-link">
          Contact
        </button>
        
        {/* Language Selector */}
        <div className="language-selector">
          <button 
            className="language-button"
            onClick={() => setLangMenuOpen(!langMenuOpen)}
          >
            <Globe size={20} />
            <span>{currentLanguage}</span>
          </button>
          
          {langMenuOpen && (
            <div className="language-dropdown">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  className={`language-option ${currentLanguage === lang.code ? 'active' : ''}`}
                  onClick={() => {
                    onLanguageChange(lang.code);
                    setLangMenuOpen(false);
                  }}
                >
                  {lang.nativeName}
                </button>
              ))}
            </div>
          )}
        </div>

        <button onClick={() => scrollToSection('contact')} className="btn-primary header-cta">
          Get Started
        </button>
      </nav>

      {/* Mobile Menu Button */}
      <button 
        className="mobile-menu-button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <button onClick={() => scrollToSection('services')} className="mobile-nav-link">
            Services
          </button>
          <button onClick={() => scrollToSection('about')} className="mobile-nav-link">
            About
          </button>
          <button onClick={() => scrollToSection('contact')} className="mobile-nav-link">
            Contact
          </button>
          <div className="mobile-language-section">
            {languages.map((lang) => (
              <button
                key={lang.code}
                className={`mobile-language-option ${currentLanguage === lang.code ? 'active' : ''}`}
                onClick={() => {
                  onLanguageChange(lang.code);
                  setMobileMenuOpen(false);
                }}
              >
                {lang.nativeName}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
