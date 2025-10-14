import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const PremiumHero = () => {
  const [textIndex, setTextIndex] = useState(0);

  const rotatingTexts = [
    "Digital Excellence",
    "User Experience",
    "Clean Code",
    "Innovation",
    "Performance",
    "Creativity"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % rotatingTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [rotatingTexts.length]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/cv/simphiwe-mvumvu-cv.pdf';
    link.download = 'Simphiwe-Mvumvu-CV.pdf';
    
    link.onerror = () => {
      alert('CV download failed. Please contact me directly for my resume.');
    };
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-container container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="hero-badge glass"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            role="status"
            aria-label="Available for hire"
          >
            <i className="fas fa-bolt" aria-hidden="true"></i>
            Available for Hire
          </motion.div>
          
          <motion.h1 
            className="hero-title"
            id="hero-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Simphiwe Mvumvu
            <br />
            <span className="text-gradient" aria-live="polite">
              {rotatingTexts[textIndex]}
            </span>
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Junior Frontend Developer specializing in React ecosystems, Angular, Node.js, 
            performance optimization, and scalable architecture. Passionate about creating 
            digital solutions that make a meaningful impact.
          </motion.p>
          
          <motion.div 
            className="hero-stats grid grid-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            aria-label="Professional statistics"
          >
            {[
              { number: "3+", label: "Projects Delivered", icon: "fas fa-rocket" },
              { number: "98%", label: "Client Satisfaction", icon: "fas fa-heart" },
              { number: "1+", label: "Years Experience", icon: "fas fa-calendar-alt" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card glass"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <motion.button 
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="View my portfolio projects"
            >
              <i className="fas fa-eye" aria-hidden="true"></i>
              Explore My Work
            </motion.button>
            
            <motion.button 
              className="btn btn-accent"
              onClick={downloadCV}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Download my CV"
            >
              <i className="fas fa-download" aria-hidden="true"></i>
              Download CV
            </motion.button>

            <motion.button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Contact me"
            >
              <i className="fas fa-paper-plane" aria-hidden="true"></i>
              Let's Talk
            </motion.button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
        >
          <div className="profile-container">
            <div className="profile-frame glass floating">
              <img 
                src="../img/simphiwe.jpeg" 
                alt="Simphiwe Mvumvu - Junior Frontend Developer"
                className="profile-image"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgdmlld0JveD0iMCAwIDQwMCA1MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNTAwIiBmaWxsPSIjMUEyQTMzIi8+CjxjaXJjbGUgY3g9IjIwMCIgY3k9IjE1MCIgcj0iNjAiIGZpbGw9IiNGRkQ3MDAiLz4KPHJlY3QgeD0iMTIwIiB5PSIyNDAiIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiByeD0iMjAiIGZpbGw9IiNGRkQ3MDAiLz4KPC9zdmc+';
                }}
              />
              <motion.div
                className="glow-effect"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  borderRadius: '16px',
                  pointerEvents: 'none'
                }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(26, 54, 93, 0.4)',
                    '0 0 40px rgba(26, 54, 93, 0.8)',
                    '0 0 20px rgba(26, 54, 93, 0.4)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                aria-hidden="true"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PremiumHero;