import React, { useState, useEffect } from 'react';
import './App.css';

// Components
import AdvanceHeader from "./components/AdvanceHeader";
import PremiumHero from "./components/PremiumHero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Set page title for SEO
    document.title = "Simphiwe Mvumvu | Frontend Developer Portfolio";
    
    // Set meta description for SEO
    const metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Portfolio of Simphiwe Mvumvu, a Frontend Developer specializing in React, Angular, Node.js, and modern web technologies. View my projects and contact me for collaborations.';
      document.head.appendChild(meta);
    }

    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Add scroll event listener to update active section
    const handleScroll = () => {
      const sections = ['home', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="advanced-portfolio">
      {/* Skip to main content link for accessibility */}
      <a href="#home" className="skip-link">Skip to main content</a>
      
      <AdvanceHeader
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main id="main-content">
        <PremiumHero />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;