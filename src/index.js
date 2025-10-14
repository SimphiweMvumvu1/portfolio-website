import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Add structured data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Simphiwe Mvumvu",
  "jobTitle": "Junior Frontend Developer",
  "url": "https://codewithconviction.com",
  "sameAs": [
    "https://github.com/simphiwemvumvu",
    "https://linkedin.com/in/simphiwemvumvu",
    "https://twitter.com/simphiwemvumvu"
  ],
  "worksFor": {
    "@type": "Organization",
    "name": "Code With Conviction"
  },
  "description": "Junior Frontend Developer specializing in React ecosystems, Angular, Node.js, performance optimization, and scalable architecture."
};

// Inject structured data into the document head
const script = document.createElement('script');
script.type = 'application/ld+json';
script.text = JSON.stringify(structuredData);
document.head.appendChild(script);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);