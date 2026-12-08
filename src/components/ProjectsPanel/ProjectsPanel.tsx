import { useState, useRef, useCallback } from 'react';
import styles from './ProjectsPanel.module.scss';
import ProjectDetail from './ProjectDetail';
import DetailErrorBoundary from './DetailErrorBoundary';
import { PROJECTS_DATA } from '../../data/projectsData';
import type { Project } from '../../types';

interface ProjectsPanelProps {
  isOpen: boolean;
}

const ProjectsPanel = ({ isOpen }: ProjectsPanelProps) => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [wasOpen, setWasOpen] = useState(isOpen);
  const cardRefs = useRef(new Map<string, HTMLButtonElement>());

  // Offcanvas keeps its children mounted, so drop the open detail when the
  // panel closes. Adjusting state during render avoids an extra effect pass.
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (!isOpen) setActiveProject(null);
  }

  const handleBack = useCallback(() => {
    setActiveProject((current) => {
      if (current) {
        // Return focus to the card that opened the detail.
        const card = cardRefs.current.get(current.id);
        requestAnimationFrame(() => card?.focus());
      }
      return null;
    });
  }, []);

  return (
    <div className={styles.projectsPanel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Projects</h2>
        <span className={styles.titleHindi}>प्रोजेक्ट्स</span>
      </div>

      <div className={styles.grid}>
        {PROJECTS_DATA.map((project) => (
          <button
            key={project.id}
            type="button"
            ref={(el) => {
              if (el) cardRefs.current.set(project.id, el);
              else cardRefs.current.delete(project.id);
            }}
            className={styles.card}
            onClick={() => setActiveProject(project)}
          >
            <div className={styles.cardMedia}>
              {project.device === 'phone' ? (
                <img src={project.cover} alt="" className={styles.cardPhoneImg} loading="lazy" />
              ) : (
                // Wide site screenshot: the page in a small browser frame
                <div className={styles.cardFrame}>
                  <span className={styles.cardFrameBar} aria-hidden="true" />
                  <img src={project.cover} alt="" loading="lazy" />
                </div>
              )}
            </div>
            <div className={styles.cardText}>
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardCompany}>{project.company}</p>
            </div>
          </button>
        ))}
      </div>

      {isOpen && activeProject && (
        // keyed per project, so one failing project doesn't block the others
        <DetailErrorBoundary key={activeProject.id} onBack={handleBack}>
          <ProjectDetail project={activeProject} onBack={handleBack} />
        </DetailErrorBoundary>
      )}
    </div>
  );
};

export default ProjectsPanel;
