import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: "Iron Peak Fitness",
      description: "A modern gym website frontend featuring class booking, membership plans, and trainer profiles. Built with responsive design and interactive UI components to showcase fitness services and facility amenities.",
      category: "frontend",
      technologies: ["React", "CSS3", "JavaScript", "HTML5", "Responsive Design"],
      image: "/img/IronPeak.png",
      liveLink: "https://github.com/SimphiweMvumvu1/IronPeakj",
      codeLink: "https://github.com/SimphiweMvumvu1/IronPeakj",
      status: "Frontend"
    },
    {
      id: 2,
      title: "Medical Center Appointment System",
      description: "Doctor appointment booking platform with patient management system. Features include appointment scheduling, doctor profiles, patient registration, and administrative dashboard for healthcare providers.",
      category: "frontend",
      technologies: ["Angular", "TypeScript", "Bootstrap", "RxJS", "HTML5"],
      image: "/img/DoctorAppointment.png",
      liveLink: "https://github.com/SimphiweMvumvu1/DoctorAppointment-",
      codeLink: "https://github.com/SimphiweMvumvu1/DoctorAppointment-",
      status: "Healthcare"
    },
    {
      id: 3,
      title: "CSK E-Commerce Platform",
      description: "Full-stack e-commerce solution with shopping cart, user authentication, product catalog, and secure payment integration. Features fast delivery tracking and comprehensive admin panel for inventory management.",
      category: "fullstack",
      technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      image: "/img/CSK.png",
      liveLink: "https://github.com/KuhleTau/MUT-MERN-Stack-Project/tree/CALEB",
      codeLink: "https://github.com/KuhleTau/MUT-MERN-Stack-Project/tree/CALEB",
      status: "Full Stack"
    },
    {
      id: 4,
      title: "StaySafe Community Safety App",
      description: "Real-time community safety platform enabling anonymous crime reporting, safety alerts, and neighborhood watch coordination. Features include interactive safety maps, emergency contacts, and community chat functionality.",
      category: "fullstack",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Mapbox"],
      image: "/img/StaySafe.png",
      liveLink: "https://github.com/SimphiweMvumvu1/staysafe-app",
      codeLink: "https://github.com/SimphiweMvumvu1/staysafe-app",
      status: "Community"
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'fullstack', label: 'Full Stack' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="container">
        <motion.h2 
          className="section-title"
          id="projects-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Featured Projects
        </motion.h2>
        
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          A curated selection of projects that demonstrate my problem-solving approach, technical expertise, and commitment to delivering exceptional user experiences
        </motion.p>
        
        <motion.div 
          className="project-filters"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          role="group"
          aria-label="Filter projects by category"
        >
          {filters.map(filter => (
            <motion.button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-pressed={activeFilter === filter.id}
              aria-label={`Show ${filter.label} projects`}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>
        
        <motion.div 
          className="projects-grid"
          layout
          role="list"
          aria-label="Projects list"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card glass"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              layout
              role="listitem"
            >
              <div className="project-image">
                <img 
                  src={project.image} 
                  alt={`Screenshot of ${project.title} project`}
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDQwMCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjUwIiBmaWxsPSIjMUEyQTMzIi8+CjxwYXRoIGQ9Ik0yMDAgMTI1TDE1MCAxMDBMMjAwIDc1TDI1MCAxMDBMMjAwIDEyNVoiIGZpbGw9IiNGRkQ3MDAiLz4KPHRleHQgeD0iMjAwIiB5PSIxNjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNGRkZGRkYiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCI+UHJvamVjdCBJbWFnZTwvdGV4dD4KPC9zdmc+';
                  }}
                />
                <div className="project-overlay">
                  <div className="project-links">
                    <a 
                      href={project.liveLink} 
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View live demo of ${project.title}`}
                    >
                      <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                      Live Demo
                    </a>
                    <a 
                      href={project.codeLink} 
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View source code of ${project.title}`}
                    >
                      <i className="fab fa-github" aria-hidden="true"></i>
                      View Code
                    </a>
                  </div>
                </div>
                <div className="project-badge">
                  {project.status}
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-technologies" aria-label="Technologies used">
                  {project.technologies.map(tech => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;