// src/components/skills.jsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  FaHtml5, FaCss3, FaReact, FaGitAlt,
  FaUsers, FaLightbulb, FaComment, FaClock, FaRocket, FaBootstrap, FaSass
} from 'react-icons/fa';
import { SiAdobecreativecloud, SiJavascript, SiLaravel } from 'react-icons/si'; // Tambahkan SiLaravel di sini

const FigmaIcon = () => (
  <svg viewBox="0 0 38 57" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M19 28.5c0-5.247 4.253-9.5 9.5-9.5s9.5 4.253 9.5 9.5-4.253 9.5-9.5 9.5-9.5-4.253-9.5-9.5z" fill="#1ABCFE"/>
    <path d="M0 47.5C0 42.253 4.253 38 9.5 38H19v9.5c0 5.247-4.253 9.5-9.5 9.5S0 52.747 0 47.5z" fill="#0ACF83"/>
    <path d="M19 0v19h9.5c5.247 0 9.5-4.253 9.5-9.5S33.747 0 28.5 0H19z" fill="#FF7262"/>
    <path d="M0 9.5C0 14.747 4.253 19 9.5 19H19V0H9.5C4.253 0 0 4.253 0 9.5z" fill="#F24E1E"/>
    <path d="M0 28.5C0 33.747 4.253 38 9.5 38H19V19H9.5C4.253 19 0 23.253 0 28.5z" fill="#A259FF"/>
  </svg>
);

const hardSkillsData = [
  { name: 'Figma', icon: FigmaIcon, color: null },
  { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
  { name: 'CSS', icon: FaCss3, color: '#1572B6' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'React JS', icon: FaReact, color: '#61DAFB' }, // React JS sudah ada
  { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' }, // Tambahkan Laravel di sini
];

const softSkillsData = [
  { name: 'Kerja Tim', icon: FaUsers, color: '#4CAF50' },
  { name: 'Kreativitas', icon: FaLightbulb, color: '#FFC107' },
  { name: 'Komunikasi', icon: FaComment, color: '#2196F3' },
  { name: 'Manajemen Waktu', icon: FaClock, color: '#FF9800' },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <h2>Hard Skills</h2>
      <div className="skills-grid hard-skills">
        {hardSkillsData.map((skill, index) => (
          <motion.div 
            key={index} 
            className="skill-card"
            whileHover={{ scale: 1.1, rotate: 2 }} 
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {skill.icon && <skill.icon style={skill.color ? { color: skill.color } : {}} />}
            <p>{skill.name}</p>
          </motion.div>
        ))}
      </div>

      <h2>Soft Skills</h2>
      <div className="skills-grid soft-skills">
        {softSkillsData.map((skill, index) => (
          <motion.div 
            key={index} 
            className="skill-card"
            whileHover={{ scale: 1.1, rotate: -2 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {skill.icon && <skill.icon style={skill.color ? { color: skill.color } : {}} />}
            <p>{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;