 // src/components/experience.jsx
import React, { useState } from 'react';
import experienceData from '../data/dataexperience.jsx';

const Experience = () => {
  // Indeks baris yang terbuka. -1 = semua tertutup. Baris pertama terbuka di awal.
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="experience" className="experience-section">
      <div className="experience-head">
        <h2>Experience</h2>
        <p className="experience-intro">
          Setiap peran dan proyek membentuk keterampilan serta minat saya di dunia desain.
        </p>
      </div>

      <ul className="experience-list">
        {experienceData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <li key={item.id} className={`experience-item${isOpen ? ' open' : ''}`}>
              <button
                type="button"
                className="experience-row"
                aria-expanded={isOpen}
                aria-controls={`experience-desc-${item.id}`}
                onClick={() => toggle(index)}
              >
                <span className="experience-period">{item.period}</span>
                <span className="experience-role">{item.role}</span>
                <span className="experience-org">{item.org}</span>
              </button>
              <div id={`experience-desc-${item.id}`} className="experience-desc">
                <div className="experience-desc-inner">
                  <p>{item.description}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Experience;