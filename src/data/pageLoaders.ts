export interface ProjectOverviewMeta {
  label: string;
  value?: string;
  chips?: string[];
}

export interface ProjectPageData {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  toc: { id: string; label: string }[];
  overview: {
    badge: string;
    iconText?: string;
    iconSrc?: string;
    iconAlt?: string;
    cardTitle: string;
    cardSubtitle: string;
    gallery: { src: string; alt: string; caption: string }[];
    meta: ProjectOverviewMeta[];
  } | null;
  bodyHtml: string;
}

export interface AssignmentPageData {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  toc: { id: string; label: string }[];
  pageCss: string | null;
  bodyHtml: string;
}

type JsonModule<T> = { default: T };

// Statically analyzable per-slug import maps (vercel-react-best-practices: bundle-analyzable-paths)
export const PROJECT_LOADERS: Record<string, () => Promise<JsonModule<ProjectPageData>>> = {
  'project-01-pharmacy': () => import('./projects/project-01-pharmacy.json'),
  'project-02-nuri': () => import('./projects/project-02-nuri.json'),
  'project-03-warrior': () => import('./projects/project-03-warrior.json'),
  'project-04-capstone': () => import('./projects/project-04-capstone.json'),
  'sub-01-pawn': () => import('./projects/sub-01-pawn.json'),
  'sub-02-otter': () => import('./projects/sub-02-otter.json'),
  'sub-03-damda': () => import('./projects/sub-03-damda.json'),
  'sub-04-limbus-ui': () => import('./projects/sub-04-limbus-ui.json'),
  'sub-05-chuseok': () => import('./projects/sub-05-chuseok.json'),
  'sub-06-winter': () => import('./projects/sub-06-winter.json'),
  'sub-07-maple': () => import('./projects/sub-07-maple.json'),
  'sub-08-limbus-analysis': () => import('./projects/sub-08-limbus-analysis.json'),
  'sub-09-wow': () => import('./projects/sub-09-wow.json'),
  'sub-10-emoticons': () => import('./projects/sub-10-emoticons.json'),
  'sub-11-coursework': () => import('./projects/sub-11-coursework.json')
};

export const ASSIGNMENT_LOADERS: Record<string, () => Promise<JsonModule<AssignmentPageData>>> = {
  'assignment-01': () => import('./assignments/assignment-01.json'),
  'assignment-02': () => import('./assignments/assignment-02.json'),
  'assignment-02a': () => import('./assignments/assignment-02a.json'),
  'assignment-03': () => import('./assignments/assignment-03.json'),
  'assignment-04': () => import('./assignments/assignment-04.json'),
  'assignment-05': () => import('./assignments/assignment-05.json'),
  'assignment-06': () => import('./assignments/assignment-06.json'),
  'assignment-07': () => import('./assignments/assignment-07.json'),
  'assignment-08': () => import('./assignments/assignment-08.json'),
  'assignment-09': () => import('./assignments/assignment-09.json'),
  'assignment-10': () => import('./assignments/assignment-10.json')
};

export const ASSIGNMENT_CSS_LOADERS: Record<string, () => Promise<unknown>> = {
  'assignment-01.css': () => import('../styles/assignments/assignment-01.css'),
  'assignment-02.css': () => import('../styles/assignments/assignment-02.css'),
  'assignment-03.css': () => import('../styles/assignments/assignment-03.css'),
  'assignment-04.css': () => import('../styles/assignments/assignment-04.css'),
  'assignment-05.css': () => import('../styles/assignments/assignment-05.css'),
  'assignment-06.css': () => import('../styles/assignments/assignment-06.css'),
  'assignment-08.css': () => import('../styles/assignments/assignment-08.css'),
  'assignment-09.css': () => import('../styles/assignments/assignment-09.css'),
  'assignment-10.css': () => import('../styles/assignments/assignment-10.css')
};
