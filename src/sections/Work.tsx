import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink } from 'lucide-react';
import tasteHavenImg from '../assets/tastehaven-project.png';
import hmsImg from '../assets/hms-project.png';
import portfolioImg from '../assets/portfolio.png';

gsap.registerPlugin(ScrollTrigger);

interface WorkProps {
  onSetCursor: (text: string, isHovering: boolean) => void;
}

interface ProjectItem {
  image: string;
  title: string;
  category: string;
  description: string;
  link: string;
  hasImage: boolean;
  accent?: string;
}

const projects: ProjectItem[] = [
  {
    image: portfolioImg,
    title: 'PORTFOLIO',
    category: 'REACT · TYPESCRIPT · TAILWIND CSS · GSAP',
    description: 'Personal portfolio showcasing projects, experience, and skills with smooth animations, responsive design, and interactive UI elements.',
    link: '/',
    hasImage: true,
  },
  {
    image: tasteHavenImg,
    title: 'TASTE HAVEN',
    category: 'REACT · TAILWIND CSS · FRAMER MOTION',
    description: 'Fully responsive restaurant website with interactive UI, online table reservation system, dynamic menu showcase, customer reviews, and contact features.',
    link: 'https://taste-haven-dusky.vercel.app/',
    hasImage: true,
  },
  {
    image: hmsImg,
    title: 'HOSTEL MANAGEMENT SYSTEM',
    category: 'HTML · CSS · JAVASCRIPT · PHP · MySQL',
    description: 'Web-based system to manage hostel operations including student records, room allocation, fee management, and complaints.',
    link: 'https://github.com/ParmarUday1011',
    hasImage: true,
  },
];

const workStyles = `
.work-grid {
  display: grid;
  gap: 28px;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
}

@media (max-width: 767px) {
  .work-grid {
    grid-template-columns: 1fr;
  }
}
`;

export default function Work({ onSetCursor }: WorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const animateCard = (card: HTMLElement, hover: boolean) => {
    gsap.to(card, {
      y: hover ? -12 : 0,
      scale: hover ? 1.02 : 1,
      borderColor: hover ? 'rgba(255,109,47,0.24)' : 'rgba(255,255,255,0.08)',
      boxShadow: hover ? '0 35px 90px rgba(0,0,0,0.28)' : '0 0 0 rgba(0,0,0,0)',
      backgroundColor: hover ? '#141414' : '#111',
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('.work-card');
      const images = cardsRef.current?.querySelectorAll('.project-image');
      const titles = cardsRef.current?.querySelectorAll('.project-title');
      const metas = cardsRef.current?.querySelectorAll('.project-meta');
      const links = cardsRef.current?.querySelectorAll('.project-link');

      if (cards) {
        gsap.fromTo(
          cards,
          { scale: 0.92, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
          }
        );
      }

      if (images) {
        gsap.fromTo(
          images,
          { scale: 0.96, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.15 }
        );
      }

      if (titles) {
        gsap.fromTo(
          titles,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', stagger: 0.12, delay: 0.18 }
        );
      }

      if (metas) {
        gsap.fromTo(
          metas,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.12, delay: 0.22 }
        );
      }

      if (links) {
        gsap.fromTo(
          links,
          { x: 16, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.12, delay: 0.25 }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const dots = cardsRef.current?.querySelectorAll('.pulse-dot');
    if (dots?.length) {
      gsap.to(dots, {
        scale: 1.25,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }
  }, []);

  return (
    <>
      <style>{workStyles}</style>
      <section
      ref={sectionRef}
      id="work"
      style={{ backgroundColor: '#101010', padding: 'clamp(60px, 10vw, 80px) 0', minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      <div style={{ maxWidth: 1440, margin: '0 auto', width: '100%', padding: '0 clamp(20px, 5vw, 40px)' }}>
        <div className="font-mono-label" style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 16 }}>SELECTED PROJECTS</div>
        <h2 className="font-display" style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 700, color: '#FFFFFF', marginBottom: 60, letterSpacing: '-2px' }}>
          MY WORK
        </h2>

        <div
          ref={cardsRef}
          className="work-grid"
        >
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="work-card"
              style={{
                position: 'relative',
                display: 'block',
                textDecoration: 'none',
                borderRadius: 24,
                border: '1px solid rgba(255,255,255,0.08)',
                background: '#111',
                overflow: 'hidden',
                transition: 'transform 0.25s ease, border-color 0.25s ease, background 0.25s ease',
              }}
              onMouseEnter={(e) => { onSetCursor('VIEW', true); animateCard(e.currentTarget as HTMLElement, true); }}
              onMouseLeave={(e) => { onSetCursor('', false); animateCard(e.currentTarget as HTMLElement, false); }}
            >
              {/* Image or styled placeholder */}
              <div
                className="project-image"
                style={{
                  position: 'relative',
                  aspectRatio: '16/10',
                  overflow: 'hidden',
                  borderRadius: 6,
                  background: project.hasImage ? 'transparent' : (project.accent || '#111'),
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 20,
                    left: 20,
                    padding: '5px 12px',
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.08)',
                    color: '#fff',
                    fontSize: 11,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    border: '1px solid rgba(255,255,255,0.12)',
                    zIndex: 2,
                  }}
                >
                  {project.title === 'TASTE HAVEN' ? 'Restaurant' : 'Dashboard'}
                </div>
                <div
                  className="pulse-dot"
                  style={{
                    position: 'absolute',
                    top: 20,
                    right: 20,
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: '#ff6d2f',
                    boxShadow: '0 0 18px rgba(255,109,47,0.45)',
                    zIndex: 2,
                  }}
                />
                {project.hasImage ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center', transition: 'transform 0.6s ease', display: 'block', backgroundColor: '#1a1a1a' }}
                    onMouseEnter={(e) => { (e.target as HTMLElement).style.transform = 'scale(1.05)'; }}
                    onMouseLeave={(e) => { (e.target as HTMLElement).style.transform = 'scale(1)'; }}
                  />
                ) : (
                  /* Gradient placeholder for company projects */
                  <div
                    style={{
                      width: '100%', height: '100%',
                      background: `linear-gradient(135deg, ${project.accent}ee 0%, #0a0a0a 100%)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    <span
                      className="font-display"
                      style={{ fontSize: 'clamp(14px, 2vw, 22px)', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.15)', textTransform: 'uppercase' }}
                    >
                      {project.link.replace('https://', '').replace('/', '')}
                    </span>
                  </div>
                )}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 30%, transparent 100%)' }} />
                <div
                  className="project-title font-display"
                  style={{
                    position: 'absolute',
                    bottom: 20,
                    left: 20,
                    fontSize: 'clamp(24px, 3vw, 44px)',
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: '-1.5px',
                    background: 'linear-gradient(120deg, #ff8a00, #f06595)',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                    textShadow: '0 2px 20px rgba(0,0,0,0.18)',
                  }}
                >
                  {project.title}
                </div>
              </div>

              {/* Meta */}
              <div className="project-meta" style={{ marginTop: 18, opacity: 0, padding: '0 20px 20px 20px' }}>
                <span className="font-mono-label" style={{ color: 'rgba(255,255,255,0.6)' }}>{project.category}</span>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.6, color: 'rgba(255,255,255,0.5)', marginTop: 8, marginBottom: 14 }}>
                  {project.description}
                </p>
                <span
                  className="project-link inline-flex items-center gap-2"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, color: '#FFFFFF', cursor: 'pointer', transition: 'transform 0.2s ease, color 0.2s ease', display: 'inline-flex' }}
                  onMouseEnter={(e) => { gsap.to(e.currentTarget, { x: 3, color: '#ff8a00', duration: 0.2, ease: 'power1.out' }); }}
                  onMouseLeave={(e) => { gsap.to(e.currentTarget, { x: 0, color: '#FFFFFF', duration: 0.2, ease: 'power1.out' }); }}
                >
                  VIEW PROJECT {project.hasImage ? <ArrowRight size={14} /> : <ExternalLink size={13} />}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
