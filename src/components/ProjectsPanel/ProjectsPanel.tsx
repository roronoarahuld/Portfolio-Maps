import { useState, useEffect, useRef } from 'react';
import styles from './ProjectsPanel.module.scss';
import ProjectDetail from './ProjectDetail';
import { PROJECTS_DATA } from '../../data/projectsData.js';

const ProjectsPanel = ({ isOpen }) => {
  const [activeProject, setActiveProject] = useState(null);
  const trackRef = useRef(null);

  // Offcanvas never unmounts its children — it just slides them off-screen.
  // Without this, closing the panel mid-detail-view and reopening it would
  // leave you stuck on ProjectDetail instead of back at the slider.
  useEffect(() => {
    if (!isOpen) {
      setActiveProject(null);
    }
  }, [isOpen]);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : 300;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  if (activeProject) {
    return (
      <ProjectDetail
        project={activeProject}
        onBack={() => setActiveProject(null)}
      />
    );
  }

  return (
    <div className={styles.projectsPanel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Projects</h2>
        <span className={styles.titleHindi}>प्रोजेक्ट्स</span>
      </div>

      <div className={styles.sliderRow}>
        <button
          className={styles.navBtn}
          onClick={() => scrollByCard(-1)}
          aria-label="Scroll left"
        >
          ‹
        </button>

        <div className={styles.sliderTrack} ref={trackRef}>
          {PROJECTS_DATA.map((project) => (
            <button
              key={project.id}
              className={styles.card}
              onClick={() => setActiveProject(project)}
            >
              <img src={project.image} alt="" className={styles.cardImage} />
              <div className={styles.cardOverlay} />
              <h3 className={styles.cardTitle}>{project.title}</h3>
            </button>
          ))}
        </div>

        <button
          className={styles.navBtn}
          onClick={() => scrollByCard(1)}
          aria-label="Scroll right"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default ProjectsPanel;
