import tasteHavenImg from '../assets/tastehaven-project.webp';
import hmsImg from '../assets/hms-project.webp';
import portfolioImg from '../assets/portfolio.webp';

/* ──────────────────────────────────────────────────────────────
 * Single source of truth for links and project content.
 * Edit values here – sections read from this file.
 * ────────────────────────────────────────────────────────────── */

export const PROFILE = {
  name: 'Uday Parmar',
  location: 'Ahmedabad, Gujarat, India',
  email: 'mr.udayparmar@gmail.com',
  phone: '+91-8980744028',
  phoneHref: 'tel:+918980744028',
} as const;

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/uday-parmar-4766aa239/',
  /** GitHub profile shown in the Hero, Footer and project cards */
  github: 'https://github.com/ParmarUday1011',
  /** GitHub profile shown in the Contact section (as requested) */
  githubContact: 'https://github.com/ParmarUday-Keyanna',
  /** Resume PDF lives in /public – replace the file to update it */
  resume: `${import.meta.env.BASE_URL}Uday-Parmar-Resume.pdf`,
  email: `mailto:${PROFILE.email}`,
} as const;

export const RESUME_FILENAME = 'Uday-Parmar-Resume.pdf';

export type ProjectKind = 'company' | 'personal';

export interface Project {
  id: string;
  title: string;
  /** Short badge shown on the preview (e.g. "Company Website") */
  badge: string;
  category: string;
  description: string;
  /** What I actually did – shown on company/client projects */
  role?: string;
  tech: string[];
  kind: ProjectKind;
  /** Only set when a real public URL exists */
  liveUrl?: string;
  codeUrl?: string;
  /** Bundled screenshot (personal projects). Company previews are picked up from src/assets/projects/<id>.(png|jpg|webp) */
  image?: string;
  /** Used for the placeholder preview when no screenshot exists */
  accent: string;
}

export const projects: Project[] = [
  /* ── Company & client websites ── */
  {
    id: 'nivtrix',
    title: 'NIVTRIX',
    badge: 'Company Website',
    category: 'Telecom & Fintech BSS/OSS Platform Company',
    description:
      'WordPress website for a B2B telecom and fintech platform company. I maintain the live site, build and redesign pages in Elementor and handle on-page SEO.',
    role: 'Website maintenance, page development and SEO',
    tech: ['WordPress', 'Elementor', 'HTML/CSS/JS', 'Rank Math'],
    kind: 'company',
    // TODO: confirm the site is served over https before publishing
    liveUrl: 'https://nivtrix.com',
    accent: '#7b1fa2',
  },
  {
    id: 'naiverse',
    title: 'NAIVERSE',
    badge: 'Company Website',
    category: 'Company Website',
    description:
      'Website converted from a React design into clean HTML and CSS sections for WordPress and Elementor.',
    role: 'Design-to-WordPress conversion',
    tech: ['HTML', 'CSS', 'JavaScript', 'WordPress', 'Elementor'],
    kind: 'company',
    accent: '#1565c0',
  },
  {
    id: 'ncybrix',
    title: 'NCYBRIX',
    badge: 'Company Website',
    category: 'Cybersecurity Company Website',
    description:
      'Multi-page cybersecurity company website implemented in WordPress and Elementor, with custom HTML, CSS and JavaScript for the layouts.',
    role: 'WordPress / Elementor implementation',
    tech: ['WordPress', 'Elementor', 'HTML', 'CSS', 'JavaScript'],
    kind: 'company',
    accent: '#00897b',
  },
  {
    id: 'nuverix',
    title: 'NUVERIX',
    badge: 'Company Website',
    // TODO: replace category/description/tech with the real details for this project
    category: 'Company Website',
    description: 'Company website project worked on as part of my role at Keyanna Technology.',
    role: 'Website development support',
    tech: ['WordPress', 'Elementor'],
    kind: 'company',
    accent: '#c62828',
  },
  {
    id: 'keyanna',
    title: 'KEYANNA TECHNOLOGY',
    badge: 'Company Website',
    category: 'AI-First Engineering Services',
    description:
      'Corporate website of the AI-first engineering services company I work for. I handle WordPress updates, on-page SEO, indexing and day-to-day maintenance.',
    role: 'Updates, SEO and maintenance',
    tech: ['WordPress', 'Elementor', 'Rank Math', 'Google Search Console'],
    kind: 'company',
    // TODO: confirm the site is served over https before publishing
    liveUrl: 'https://keyannatech.com',
    accent: '#ef6c00',
  },

  /* ── Personal projects ── */
  {
    id: 'taste-haven',
    title: 'TASTE HAVEN',
    badge: 'Restaurant',
    category: 'React · Tailwind CSS · Framer Motion',
    description:
      'Fully responsive restaurant website with interactive UI, online table reservation system, dynamic menu showcase, customer reviews, and contact features.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    kind: 'personal',
    liveUrl: 'https://taste-haven-dusky.vercel.app/',
    codeUrl: 'https://github.com/ParmarUday1011/Taste-Haven',
    image: tasteHavenImg,
    accent: '#ff6d2f',
  },
  {
    id: 'hostel-management',
    title: 'HOSTEL MANAGEMENT SYSTEM',
    badge: 'Dashboard',
    category: 'HTML · CSS · JavaScript · PHP · MySQL',
    description:
      'Web-based system to manage hostel operations including student records, room allocation, fee management, and complaints.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    kind: 'personal',
    codeUrl: LINKS.github,
    image: hmsImg,
    accent: '#ff6d2f',
  },
  {
    id: 'portfolio',
    title: 'PORTFOLIO',
    badge: 'Portfolio',
    category: 'React · TypeScript · Tailwind CSS · GSAP',
    description:
      'Personal portfolio showcasing projects, experience, and skills with smooth animations, responsive design, and interactive UI elements.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    kind: 'personal',
    image: portfolioImg,
    accent: '#ff6d2f',
  },
];

/* Screenshots dropped into src/assets/projects/<project-id>.png|jpg|webp are picked up automatically. */
const droppedImages = import.meta.glob<string>('../assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

export function getProjectImage(project: Project): string | undefined {
  if (project.image) return project.image;
  const match = Object.entries(droppedImages).find(([path]) => {
    const file = path.split('/').pop() ?? '';
    return file.replace(/\.[^.]+$/, '').toLowerCase() === project.id;
  });
  return match?.[1];
}
