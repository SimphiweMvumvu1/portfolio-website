import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AdvanceHeader = ({ activeSection, setActiveSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'skills', label: 'Expertise' },
    { id: 'projects', label: 'Portfolio' },
    { id: 'contact', label: 'Connect' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <motion.header 
        className={`advanced-header ${isScrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        role="banner"
        aria-label="Main navigation"
      >
        <div className="header-container container">
          <motion.div 
            className="logo"
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection('home')}
            style={{ cursor: 'pointer' }}
            role="button"
            aria-label="Go to homepage"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && scrollToSection('home')}
          > 
            <div className="Logoo">
              <img className="logo" src="../img/logo.png" alt="CodeWithConviction Logo" />
              <span className="logo-text">CodeWithConviction</span>
            </div>
          </motion.div>

          <nav className="nav" role="navigation" aria-label="Main menu">
            {navItems.map((item, index) => (
              <motion.a
                key={item.id}
                className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => scrollToSection(item.id)}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                role="link"
                tabIndex={0}
                aria-label={`Navigate to ${item.label} section`}
                onKeyPress={(e) => e.key === 'Enter' && scrollToSection(item.id)}
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Removed header controls since theme toggle is gone */}
        </div>
      </motion.header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              className="overlay active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
              role="button"
              aria-label="Close mobile menu"
              tabIndex={0}
              onKeyPress={(e) => e.key === 'Enter' && toggleMenu()}
            />
            <motion.div 
              className="mobile-nav"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              role="navigation"
              aria-label="Mobile menu"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  className={`mobile-nav-item ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => scrollToSection(item.id)}
                  role="link"
                  tabIndex={0}
                  aria-label={`Navigate to ${item.label} section`}
                  onKeyPress={(e) => e.key === 'Enter' && scrollToSection(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default AdvanceHeader;