import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Expertise', href: '#skills' },
    { name: 'Portfolio', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    { name: 'Web Development', href: '#skills' },
    { name: 'Mobile Apps', href: '#skills' },
    { name: 'UI/UX Design', href: '#skills' },
    { name: 'Consulting', href: '#skills' }
  ];

  const resources = [
    { name: 'Blog', href: 'https://blog.codewithconviction.com' },
    { name: 'Case Studies', href: '#projects' },
    { name: 'GitHub', href: 'https://github.com/simphiwemvumvu' },
    { name: 'Design Resources', href: '#resources' }
  ];

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-content">
          <motion.div 
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3>Code With Conviction</h3>
            <p>
              Transforming ideas into exceptional digital experiences through innovative 
              technology solutions and user-centric design principles.
            </p>
            <motion.div 
              className="social-links"
              style={{ marginTop: '1.5rem' }}
              aria-label="Social media links"
            >
              {[
                { name: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/simphiwemvumvu' },
                { name: 'LinkedIn', icon: 'fab fa-linkedin', url: 'https://linkedin.com/in/simphiwemvumvu' },
                { name: 'Twitter', icon: 'fab fa-twitter', url: 'https://twitter.com/simphiwemvumvu' },
                { name: 'Email', icon: 'fas fa-envelope', url: 'mailto:mvumvu15@gmail.com' }
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={`Visit my ${social.name} profile`}
                >
                  <i className={social.icon} aria-hidden="true"></i>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
          
          <div className="footer-links">
            <motion.div 
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4>Navigation</h4>
              <ul role="list">
                {quickLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4>Services</h4>
              <ul role="list">
                {services.map(service => (
                  <li key={service.name}>
                    <a href={service.href}>{service.name}</a>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4>Resources</h4>
              <ul role="list">
                {resources.map(resource => (
                  <li key={resource.name}>
                    <a 
                      href={resource.href}
                      target={resource.href.startsWith('http') ? '_blank' : '_self'}
                      rel={resource.href.startsWith('http') ? 'noopener noreferrer' : ''}
                    >
                      {resource.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
        
        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p>&copy; {currentYear} Code With Conviction. All rights reserved. | Built with React & Passion</p>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', opacity: 0.7 }}>
            CPUT Multimedia Design 3 Assignment - Simphiwe Mvumvu
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;