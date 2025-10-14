import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <div className="loading-screen" role="status" aria-label="Loading portfolio">
      <div className="loading-content">
        <motion.div
          className="loading-logo"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <i className="fas fa-code" aria-hidden="true"></i>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            color: 'white',
            marginBottom: '2rem',
            fontSize: '2.5rem',
            fontWeight: '800'
          }}
        >
          Code With Conviction
        </motion.h2>
        
        <div className="loading-bar">
          <motion.div
            className="loading-progress"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
        </div>
        
        <motion.p 
          className="loading-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          Loading portfolio content...
        </motion.p>
      </div>
    </div>
  );
};

export default LoadingScreen;