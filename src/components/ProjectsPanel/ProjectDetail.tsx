import styles from './ProjectDetail.module.scss';

const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="#1e1e1e" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const ProjectDetail = ({ project, onBack }) => {
  return (
    <div className={styles.projectDetail}>
      <div className={styles.hero}>
        <img src={project.image} alt="" className={styles.heroImage} />
      </div>

      <div className={styles.body}>
        <div className={styles.metaRow}>
          <span className={styles.typeBadge}>{project.type}</span>
          <span className={styles.year}>{project.year}</span>
        </div>

        <div className={styles.header}>
          <button className={styles.backBtn} onClick={onBack} aria-label="Back to projects">
            <BackIcon />
          </button>
          <h2 className={styles.title}>{project.title}</h2>
        </div>

        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>

        <p className={styles.fullDesc}>{project.fullDesc}</p>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkBtn}
          >
            View project ↗
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;
