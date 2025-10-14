import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setIsSubmitting(false);
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        setTimeout(() => {
          setSubmitStatus('');
        }, 5000);
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      setIsSubmitting(false);
      setSubmitStatus('error');
      
      setTimeout(() => {
        setSubmitStatus('');
      }, 5000);
    }
  };

  const contactMethods = [
    {
      title: 'Email',
      details: 'mvumvu15@gmail.com',
      icon: 'fas fa-envelope',
      link: 'mailto:mvumvu15@gmail.com'
    },
    {
      title: 'Phone',
      details: '+27 79 936 1167',
      icon: 'fas fa-phone',
      link: 'tel:+27799361167'
    },
    {
      title: 'Location',
      details: 'Cape Town, South Africa',
      icon: 'fas fa-map-marker-alt',
      link: 'https://maps.google.com/?q=Cape+Town,+South+Africa'
    },
    {
      title: 'LinkedIn',
      details: 'linkedin.com/in/simphiwemvumvu',
      icon: 'fab fa-linkedin',
      link: 'https://www.linkedin.com/in/simphiwe-mvumvu-b6a520272/'
    }
  ];

  const socialLinks = [
    { name: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/simphiwemvumvu' },
    { name: 'Twitter', icon: 'fab fa-twitter', url: 'https://twitter.com/simphiwemvumvu' },
    { name: 'LinkedIn', icon: 'fab fa-linkedin', url: 'https://linkedin.com/in/simphiwemvumvu' },
    { name: 'CodePen', icon: 'fab fa-codepen', url: 'https://codepen.io/simphiwemvumvu' }
  ];

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="container">
        <motion.h2 
          className="section-title"
          id="contact-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Let's Connect
        </motion.h2>
        
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Ready to bring your next project to life? Let's discuss how we can work together.
        </motion.p>

        <div className="contact-content">
          <motion.div 
            className="contact-methods"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.title}
                href={method.link}
                className="contact-method glass"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                target={method.link.startsWith('http') ? '_blank' : '_self'}
                rel={method.link.startsWith('http') ? 'noopener noreferrer' : ''}
                aria-label={`Contact via ${method.title}: ${method.details}`}
              >
                <div className="method-icon">
                  <i className={method.icon} aria-hidden="true"></i>
                </div>
                <div className="method-details">
                  <h4>{method.title}</h4>
                  <p>{method.details}</p>
                </div>
              </motion.a>
            ))}
            
            <motion.div 
              className="social-links"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              aria-label="Social media links"
            >
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${social.name} profile`}
                >
                  <i className={social.icon} aria-hidden="true"></i>
                </a>
              ))}
            </motion.div>
          </motion.div>

          <motion.form 
            className="contact-form glass"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            noValidate
          >
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email address"
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="What is this regarding?"
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell me about your project or inquiry..."
                aria-required="true"
              ></textarea>
            </div>

            <motion.button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
              whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
              aria-label={isSubmitting ? 'Sending message...' : 'Send message'}
            >
              <i className="fas fa-paper-plane" aria-hidden="true"></i>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </motion.button>

            {submitStatus === 'success' && (
              <motion.div
                className="submit-success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                aria-live="polite"
              >
                <i className="fas fa-check-circle" aria-hidden="true"></i>
                Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}
            
            {submitStatus === 'error' && (
              <motion.div
                className="submit-error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                aria-live="polite"
              >
                <i className="fas fa-exclamation-circle" aria-hidden="true"></i>
                There was an error sending your message. Please try again or contact me directly via email.
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;