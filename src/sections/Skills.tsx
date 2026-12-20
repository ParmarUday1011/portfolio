import { useEffect, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Gauge,
  Globe,
  Layers,
  Network,
  Search,
  SearchCheck,
  Server,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const iconBase = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

interface Skill {
  name: string;
  /** Brand icon URL (devicon) */
  icon?: string;
  /** Generic icon when no brand icon exists */
  Icon?: LucideIcon;
  glow: string;
  invert?: boolean;
}

interface SkillCategory {
  label: string;
  category: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    label: '01',
    category: 'FRONTEND DEVELOPMENT',
    skills: [
      { name: 'HTML5', icon: `${iconBase}/html5/html5-original.svg`, glow: '#E34F26' },
      { name: 'CSS3', icon: `${iconBase}/css3/css3-original.svg`, glow: '#1572B6' },
      { name: 'JavaScript', icon: `${iconBase}/javascript/javascript-original.svg`, glow: '#F7DF1E' },
      { name: 'React.js', icon: `${iconBase}/react/react-original.svg`, glow: '#61DAFB' },
      { name: 'Bootstrap', icon: `${iconBase}/bootstrap/bootstrap-original.svg`, glow: '#7952B3' },
      { name: 'Tailwind CSS', icon: `${iconBase}/tailwindcss/tailwindcss-original.svg`, glow: '#38B2AC' },
    ],
  },
  {
    label: '02',
    category: 'WORDPRESS DEVELOPMENT',
    skills: [
      { name: 'WordPress', icon: `${iconBase}/wordpress/wordpress-plain.svg`, glow: '#21759B', invert: true },
      { name: 'Elementor', Icon: Layers, glow: '#D30C5C' },
    ],
  },
  {
    label: '03',
    category: 'SEO & ANALYTICS',
    skills: [
      { name: 'Rank Math SEO', Icon: TrendingUp, glow: '#4C6EF5' },
      { name: 'Search Console', Icon: Search, glow: '#4285F4' },
      { name: 'On-Page SEO', Icon: SearchCheck, glow: '#34A853' },
      { name: 'Performance Optimization', Icon: Gauge, glow: '#FBBC05' },
    ],
  },
  {
    label: '04',
    category: 'HOSTING & WEB OPERATIONS',
    skills: [
      { name: 'Website Hosting', Icon: Server, glow: '#8E9AAF' },
      { name: 'SSL Configuration', Icon: ShieldCheck, glow: '#2FBF71' },
      { name: 'Domain Management', Icon: Globe, glow: '#4DABF7' },
      { name: 'DNS Management', Icon: Network, glow: '#B197FC' },
      { name: 'Cloudflare', icon: `${iconBase}/cloudflare/cloudflare-original.svg`, glow: '#F38020' },
    ],
  },
  {
    label: '05',
    category: 'TOOLS',
    skills: [
      { name: 'Git', icon: `${iconBase}/git/git-original.svg`, glow: '#F05032' },
      { name: 'GitHub', icon: `${iconBase}/github/github-original.svg`, glow: '#a0a0ff', invert: true },
      { name: 'VS Code', icon: `${iconBase}/vscode/vscode-original.svg`, glow: '#007ACC' },
      { name: 'Figma', icon: `${iconBase}/figma/figma-original.svg`, glow: '#F24E1E' },
    ],
  },
];

const tags = [
  'Responsive Web Design',
  'UI/UX Implementation',
  'Figma to Code',
  'Component Architecture',
  'Cross-browser Compatibility',
  'REST APIs',
  'Version Control',
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' },
        }
      );
      const cards = cardsRef.current?.querySelectorAll('.skill-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.12,
            scrollTrigger: { trigger: cardsRef.current, start: 'top 85%', toggleActions: 'play none none none' },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      style={{ backgroundColor: '#0A0A0A', padding: 'clamp(60px, 10vw, 100px) 0' }}
    >
      <div style={{ maxWidth: 1440, margin: '0 auto', width: '100%', padding: '0 clamp(20px, 5vw, 40px)' }}>
        <div ref={headingRef}>
          <div className="font-mono-label" style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 20 }}>TECHNICAL EXPERTISE</div>
          <h2
            id="skills-heading"
            className="font-display"
            style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-2px', marginBottom: 80, lineHeight: 1 }}
          >
            • SKILLS
          </h2>
        </div>

        <div
          ref={cardsRef}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 0, borderTop: '1px solid rgba(255,255,255,0.06)', borderLeft: '1px solid rgba(255,255,255,0.06)' }}
        >
          {skillCategories.map((cat) => (
            <div
              key={cat.category}
              className="skill-card"
              style={{ background: '#0A0A0A', padding: 'clamp(28px, 4vw, 44px) clamp(24px, 3vw, 36px)', display: 'flex', flexDirection: 'column', transition: 'background 0.3s', borderRight: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#141414'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '#0A0A0A'; }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 36 }}>
                <h3 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.5px', lineHeight: 1.2 }}>
                  {cat.category}
                </h3>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.08em' }}>
                  {cat.label}
                </span>
              </div>

              <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 16, listStyle: 'none', padding: 0, margin: 0 }}>
                {cat.skills.map((skill) => (
                  <SkillIcon key={skill.name} skill={skill} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <ul style={{ marginTop: 60, display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', listStyle: 'none', padding: 0 }}>
          {tags.map((tag) => (
            <li
              key={tag}
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.12em',
                border: '1px solid rgba(255,255,255,0.12)', padding: '6px 14px',
                color: 'rgba(255,255,255,0.4)', borderRadius: 2,
              }}
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SkillIcon({ skill }: { skill: Skill }) {
  const { name, icon, Icon, glow, invert } = skill;
  const [hover, setHover] = useState(false);
  const [broken, setBroken] = useState(false);
  const showBrand = Boolean(icon) && !broken;

  return (
    <li style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 64 }}>
      <div
        title={name}
        style={{
          width: 48, height: 48, borderRadius: 10,
          background: hover ? `${glow}22` : 'rgba(255,255,255,0.06)',
          border: `1px solid ${hover ? `${glow}88` : 'rgba(255,255,255,0.1)'}`,
          transform: hover ? 'translateY(-4px)' : 'translateY(0)',
          boxShadow: hover ? `0 8px 24px ${glow}55` : 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background 0.25s, border-color 0.25s, transform 0.25s, box-shadow 0.25s',
          color: hover ? '#fff' : 'rgba(255,255,255,0.75)',
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {showBrand ? (
          <img
            src={icon}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            width={28}
            height={28}
            onError={() => setBroken(true)}
            style={{ width: 28, height: 28, objectFit: 'contain', filter: invert ? 'brightness(0) invert(1)' : 'none' }}
          />
        ) : Icon ? (
          <Icon size={24} aria-hidden="true" />
        ) : (
          <span aria-hidden="true" style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700 }}>
            {name.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>
      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, color: 'rgba(255,255,255,0.55)', textAlign: 'center', letterSpacing: '0.02em', lineHeight: 1.25 }}>
        {name}
      </span>
    </li>
  );
}
