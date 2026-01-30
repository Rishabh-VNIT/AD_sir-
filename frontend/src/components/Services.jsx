import React from 'react';
import { Code, Smartphone, Bot, Phone, Cloud, Zap, ArrowRight } from 'lucide-react';
import { services } from '../mockData';

const iconMap = {
  Code: Code,
  Smartphone: Smartphone,
  Bot: Bot,
  Phone: Phone,
  Cloud: Cloud,
  Zap: Zap
};

export const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="section-header">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          Comprehensive IT solutions powered by cutting-edge technology
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => {
          const IconComponent = iconMap[service.icon];
          return (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                <IconComponent size={32} />
              </div>
              
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index} className="service-feature">
                    <span className="feature-dot"></span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="service-learn-more">
                Learn More
                <ArrowRight size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
