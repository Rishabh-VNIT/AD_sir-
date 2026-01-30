import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock form submission
    console.log('Form submitted:', formData);
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-header">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Ready to transform your business? Let's start the conversation.
        </p>
      </div>

      <div className="contact-container">
        {/* Contact Info */}
        <div className="contact-info">
          <h3 className="contact-info-title">Let's Build Something Amazing</h3>
          <p className="contact-info-text">
            Whether you need a cutting-edge web application, mobile app, or AI-powered solution, 
            our global team is ready to bring your vision to life.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Mail size={24} />
              </div>
              <div>
                <div className="contact-detail-label">Email</div>
                <div className="contact-detail-value">contact@nexatech.com</div>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Phone size={24} />
              </div>
              <div>
                <div className="contact-detail-label">Phone</div>
                <div className="contact-detail-value">+1 (555) 123-4567</div>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <MapPin size={24} />
              </div>
              <div>
                <div className="contact-detail-label">Global Presence</div>
                <div className="contact-detail-value">50+ Countries Worldwide</div>
              </div>
            </div>
          </div>

          <div className="contact-availability">
            <div className="availability-indicator"></div>
            <span>Available 24/7 for urgent inquiries</span>
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Your Name *</label>
            <input
              type="text"
              name="name"
              className="form-input"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="john@company.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              name="phone"
              className="form-input"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Service Interested In *</label>
            <select
              name="service"
              className="form-select"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select a service</option>
              <option value="web">Web Development & Design</option>
              <option value="mobile">Mobile App Development</option>
              <option value="chatbot">AI Chatbots & Automation</option>
              <option value="voice">AI Voice Call Systems</option>
              <option value="cloud">Cloud Solutions</option>
              <option value="digital">Digital Transformation</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Project Details *</label>
            <textarea
              name="message"
              className="form-textarea"
              placeholder="Tell us about your project..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn-primary form-submit">
            Send Message
            <Send size={20} />
          </button>
        </form>
      </div>
    </section>
  );
};
