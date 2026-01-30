import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-badge">
          <Sparkles size={16} />
          <span>World-Class IT Solutions</span>
        </div>
        
        <h1 className="hero-title">
          Transform Your Business
          <span className="hero-title-gradient"> With Next-Gen Technology</span>
        </h1>
        
        <p className="hero-description">
          We deliver cutting-edge web development, mobile apps, AI-powered chatbots, 
          voice systems, and cloud solutions that drive innovation and growth globally.
        </p>
        
        <div className="hero-cta-group">
          <button onClick={scrollToContact} className="btn-primary hero-cta">
            Start Your Project
            <ArrowRight size={20} />
          </button>
          <button onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })} className="btn-secondary">
            Explore Services
          </button>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="stat-number">500+</div>
            <div className="stat-label">Projects Delivered</div>
          </div>
          <div className="hero-stat-divider"></div>
          <div className="hero-stat">
            <div className="stat-number">50+</div>
            <div className="stat-label">Countries</div>
          </div>
          <div className="hero-stat-divider"></div>
          <div className="hero-stat">
            <div className="stat-number">98%</div>
            <div className="stat-label">Satisfaction</div>
          </div>
        </div>
      </div>

      {/* Tech Grid Background */}
      <div className="tech-grid-bg"></div>
    </section>
  );
};
