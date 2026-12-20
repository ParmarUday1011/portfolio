import { useEffect, useRef } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Code2, LayoutTemplate, Smartphone, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Highlight {
  title: string;
  description: string;
  Icon: LucideIcon;
}

// Capabilities only – no invented counts, years or percentages.
const highlights: Highlight[] = [
  { title: 'WordPress Website Development', description: 'Elementor-based websites built and maintained for live company sites.', Icon: LayoutTemplate },
  { title: 'Frontend Development', description: 'Clean HTML, CSS, JavaScript and React interfaces.', Icon: Code2 },
  { title: 'SEO & Website Optimization', description: 'Rank Math setup, on-page fixes and Search Console monitoring.', Icon: TrendingUp },
  { title: 'Responsive Web Design', description: 'Layouts that work across desktop, tablet and mobile screens.', Icon: Smartphone },
];

export default function Highlights() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gridRef.current?.querySelectorAll('.highlight-item');
      if (items) {
        gsap.fromTo(
          items,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: gridRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="highlights"
      aria-label="Professional highlights"
      style={{ backgroundColor: '#0A0A0A', padding: 'clamp(48px, 7vw, 72px) 0', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div style={{ maxWidth: 1440, margin: '0 auto', width: '100%', padding: '0 clamp(20px, 5vw, 40px)' }}>
        <ul
          ref={gridRef}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 0, borderTop: '1px solid rgba(255,255,255,0.06)', borderLeft: '1px solid rgba(255,255,255,0.06)', listStyle: 'none', padding: 0, margin: 0 }}
        >
          {highlights.map(({ title, description, Icon }) => (
            <li
              key={title}
              className="highlight-item"
              style={{ background: '#0A0A0A', padding: 'clamp(24px, 3vw, 36px)', display: 'flex', flexDirection: 'column', gap: 14, transition: 'background 0.3s', borderRight: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#141414'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '#0A0A0A'; }}
            >
              <Icon size={22} color="#ff8a00" aria-hidden="true" />
              <h3 className="font-display" style={{ fontSize: 18, fontWeight: 600, color: '#FFFFFF', letterSpacing: '-0.3px', lineHeight: 1.25 }}>
                {title}
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.6, color: 'rgba(255,255,255,0.5)' }}>
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
