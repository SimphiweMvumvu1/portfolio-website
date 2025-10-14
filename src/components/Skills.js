import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');
  const [animatedSkills, setAnimatedSkills] = useState({});

  const skillsData = {
    frontend: [
      { name: "React.js", percentage: 95, description: "Advanced React patterns, hooks, and performance optimization" },
      { name: "JavaScript (ES6+)", percentage: 98, description: "Modern JavaScript, async programming, and design patterns" },
      { name: "Angular", percentage: 90, description: "A robust front-end framework for building dynamic, single-page web applications using TypeScript." },
      { name: "HTML5/CSS3/Tailwind/Sass", percentage: 98, description: "Semantic HTML, responsive layouts with CSS Grid and Flexbox, utility-first styling with Tailwind, and advanced styling with Sass." },
      {
  name: "Adobe InDesign/Photoshop/Illustrator",
  percentage: 85,
  description: "Graphic design and visual communication skills, including layout design with InDesign, image editing in Photoshop, and vector graphics creation with Illustrator."
}
    ],
    backend: [
      { name: "Node.js", percentage: 92, description: "Express.js, RESTful APIs, and microservices architecture" },
      { name: "MongoDB", percentage: 88, description: "Database design, aggregation, and performance tuning" },
     {
  name: "Express",
  percentage: 85,
  description: "A minimal and flexible Node.js framework for building RESTful APIs, middleware, and server-side applications."
} 
    ],
    tools: [
      { name: "Git/GitHub/GitLab", percentage: 95, description: "Version control, CI/CD, and team collaboration" },
      { name: "Docker", percentage: 85, description: "Containerization, Docker Compose, and orchestration" },
      { name: "Figma", percentage: 85, description: "UI/UX design collaboration and prototyping" }
    ]
  };

  useEffect(() => {
    // Animate skills when category changes
    const timer = setTimeout(() => {
      setAnimatedSkills(prev => ({
        ...prev,
        [activeCategory]: true
      }));
    }, 100);

    return () => clearTimeout(timer);
  }, [activeCategory]);

  const categories = [
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'tools', label: 'Tools & DevOps' }
  ];

  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="container">
        <motion.h2 
          className="section-title"
          id="skills-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Technical Expertise
        </motion.h2>
        
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Mastering the Frontend Development with background knowledge in Backend. Focusing on performance, scalability, and user experience
        </motion.p>

        <motion.div 
          className="skills-categories"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          role="tablist"
          aria-label="Skill categories"
        >
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
              role="tab"
              aria-selected={activeCategory === category.id}
              aria-controls={`${category.id}-skills`}
              id={`${category.id}-tab`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        <motion.div 
          className="skills-grid"
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          role="tabpanel"
          id={`${activeCategory}-skills`}
          aria-labelledby={`${activeCategory}-tab`}
        >
          {skillsData[activeCategory].map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-card glass"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percentage">{skill.percentage}%</span>
              </div>
              
              <div className="skill-bar">
                <div 
                  className="skill-progress"
                  style={{ 
                    width: animatedSkills[activeCategory] ? `${skill.percentage}%` : '0%'
                  }}
                  aria-valuenow={skill.percentage}
                  aria-valuemin="0"
                  aria-valuemax="100"
                  role="progressbar"
                  aria-label={`${skill.name} proficiency: ${skill.percentage}%`}
                ></div>
              </div>
              
              <p className="skill-description">{skill.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;