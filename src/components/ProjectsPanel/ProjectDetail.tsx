import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ExternalLink } from 'react-feather';
import styles from './ProjectDetail.module.scss';
import type { Project } from '../../types';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

// ─── Device mockup ───────────────────────────────────────────────────────────
// Browser: a window frame around a screenshot.
// Phone: no frame — the Play Store screens already include the phone.
// `natural`: the screen takes the screenshot's own shape (hero, one image).
// Without it the screen has a fixed shape so stacked screens can crossfade.
const Device = ({ kind, natural = false, children }: { kind: Project['device']; natural?: boolean; children: React.ReactNode }) =>
  kind === 'phone' ? (
    <div className={styles.phone}>{children}</div>
  ) : (
    <div className={styles.device}>
      <div className={styles.deviceBar} aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className={`${styles.deviceScreen} ${natural ? styles.deviceScreenNatural : ''}`}>{children}</div>
    </div>
  );

// ─── Live link: opens the site or Play Store listing in a new tab ────────────
const LiveLink = ({ project, className }: { project: Project; className: string }) => (
  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={className}>
    {project.liveLabel}
    <ExternalLink size={16} aria-hidden="true" />
    <span className={styles.srOnly}> (opens in a new tab)</span>
  </a>
);

// ─── Headline with the highlighted phrase wrapped in <mark> ──────────────────
const Headline = ({ text, highlight }: { text: string; highlight?: string }) => {
  const at = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className={styles.mark}>{highlight}</mark>
      {text.slice(at + highlight.length)}
    </>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
const ProjectDetail = ({ project, onBack }: ProjectDetailProps) => {
  const titleId = useId();
  const layerRef = useRef<HTMLDivElement>(null);
  const pointRefs = useRef<(HTMLElement | null)[]>([]);

  const [activePoint, setActivePoint] = useState(0);

  // Make the page behind inert (the theme switch lives outside #root, so it
  // stays usable), focus the Back button, and close on Esc.
  useEffect(() => {
    const appRoot = document.getElementById('root');
    if (appRoot) appRoot.inert = true;
    // Focus the scrolling layer itself (not the fixed Back button), so
    // PageDown / Space / arrows / End scroll the page. Tab reaches Back next.
    layerRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (appRoot) appRoot.inert = false;
    };
  }, [onBack]);

  // Active point = the last one whose top has passed the middle of the
  // layer. Derived from the scroll position, so jumping (End key, dragging
  // the scrollbar) still lands on the right point.
  useEffect(() => {
    const root = layerRef.current;
    if (!root) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = root.getBoundingClientRect().top + root.clientHeight / 2;
      let active = 0;
      pointRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < middle) active = i;
      });
      setActivePoint(active);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    root.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      root.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const { features } = project;

  return createPortal(
    <div
      ref={layerRef}
      className={styles.layer}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <button type="button" className={styles.backBtn} onClick={onBack}>
        <ArrowLeft size={18} aria-hidden="true" />
        <span>Projects</span>
      </button>

      {/* ── 1. Hero ── */}
      <section className={styles.hero}>
        <div className={`${styles.heroText} ${styles.rise} ${styles.riseText}`}>
          <p className={styles.eyebrow}>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              {project.title}
              <span className={styles.srOnly}> (opens in a new tab)</span>
            </a>
            <span className={styles.company}> · {project.company}</span>
          </p>
          <h1 id={titleId} className={styles.headline}>
            <Headline text={project.tagline} highlight={project.highlight} />
          </h1>
          <p className={styles.summary}>{project.summary}</p>
          <ul className={styles.tech} aria-label="Built with">
            {project.tech.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <LiveLink project={project} className={styles.liveBtn} />
        </div>
        <div className={`${styles.heroDevice} ${styles.rise} ${styles.riseDevice}`}>
          {project.device === 'phone' ? (
            <div className={styles.heroPhones}>
              {project.heroImages.map((src, i) => (
                <img key={i} src={src} alt={`${project.title} screen ${i + 1}`} />
              ))}
            </div>
          ) : (
            <Device kind="browser" natural>
              <img src={project.heroImages[0]} alt={`${project.title} home page`} />
            </Device>
          )}
        </div>
      </section>

      {/* ── Story: the full confirmed write-up ── */}
      <section className={styles.story} aria-labelledby={`${titleId}-story`}>
        <h2 id={`${titleId}-story`} className={styles.storyLabel}>{project.subtitle}</h2>
        {project.description.map((para, i) => (
          <p key={i} className={styles.storyText}>{para}</p>
        ))}
      </section>

      {/* ── 2. Three features: pinned device + scrolling points ── */}
      <section className={styles.features} aria-label="How it was built">
        <div className={styles.pinned}>
          <Device kind={project.device}>
            {features.map((f, i) => (
              <img
                key={i}
                src={f.image}
                alt={i === activePoint ? `${project.title}: ${f.heading}` : ''}
                aria-hidden={i !== activePoint}
                className={`${styles.screen} ${i === activePoint ? styles.screenActive : ''}`}
              />
            ))}
          </Device>
        </div>

        <div className={styles.points}>
          {features.map((f, i) => (
            <article
              key={i}
              ref={(el) => { pointRefs.current[i] = el; }}
              data-index={i}
              className={`${styles.point} ${i === activePoint ? styles.pointActive : ''}`}
            >
              <p className={styles.pointLabel}>{f.label}</p>
              <h2 className={styles.pointHeading}>{f.heading}</h2>
              <p className={styles.pointText}>{f.text}</p>
            </article>
          ))}
        </div>
      </section>


      {/* ── 3. End ── */}
      <footer className={styles.end}>
        <LiveLink project={project} className={styles.linkBtn} />
        <button type="button" className={styles.endBtn} onClick={onBack}>
          Back to projects
        </button>
      </footer>
    </div>,
    document.body,
  );
};

export default ProjectDetail;
