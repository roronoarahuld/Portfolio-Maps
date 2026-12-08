export interface Work {
  id: string;
  company: string;
  companyHindi: string;
  initials: string;
  roleLabel: string;
  role: string;
  detailRole: string;
  duration: string;
  location: string;
  coords: [number, number];
  description: string;
}

export interface ProjectFeature {
  /**
   * Short label shown above the heading: Problem, Decision, and Result —
   * or "What I learned" where no measurable result exists yet.
   */
  label: string;
  heading: string;
  text: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  /** Employer the project was done at. */
  company: string;
  /** e.g. "Project handled during my time at Homeville Group". */
  subtitle: string;
  /** Hero headline. */
  tagline: string;
  /** Part of `tagline` to highlight. Must appear in it verbatim. */
  highlight?: string;
  /** One-line summary under the headline. */
  summary: string;
  /** Full write-up, one string per paragraph. */
  description: string[];
  tech: string[];
  /** Frame for the screenshots: a browser window, or none for phone screens
   *  (the Play Store images already include the phone frame). */
  device: 'browser' | 'phone';
  /** Card image in the Projects grid. */
  cover: string;
  /** Screens shown in the hero: one browser screenshot, or up to 4 phones. */
  heroImages: string[];
  /** Exactly three: problem, decision, result / what I learned. */
  features: [ProjectFeature, ProjectFeature, ProjectFeature];
  liveUrl: string;
  liveLabel: 'Visit live website' | 'View on Google Play';
}
