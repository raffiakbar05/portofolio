// src/components/projects.jsx
import React from 'react';
import { motion } from 'framer-motion';
import projectsData from '../data/dataprojects.jsx';

// Hanya proyek yang ditandai featured: true yang tampil di sini.
const featuredProjects = projectsData.filter((project) => project.featured);

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-head">
        <h2>Recent Works</h2>
        <p className="projects-intro">
          Kumpulan proyek pilihan yang menunjukkan proses dan cara saya menyelesaikan masalah desain.
        </p>
      </div>

      <div className="projects-grid">
        {featuredProjects.map((project, index) => (
          <motion.a
            key={project.id}
            className="project-card"
            href={project.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name}, ${project.category}. Buka proyek di tab baru`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="project-card-image">
              <img
                src={project.imageUrl}
                alt={`Tampilan proyek ${project.name}`}
                style={{ objectPosition: project.imagePosition }}
              />
            </div>
            <div className="project-card-details">
              <div className="project-card-head">
                <h3>{project.name}</h3>
                {project.year && <span className="project-year">{project.year}</span>}
              </div>
              <p className="project-category">{project.category}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Projects;