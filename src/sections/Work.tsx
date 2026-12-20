import { useEffect, useRef, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { GitHubIcon } from '../components/SocialIcons';
import { getProjectImage, projects, type Project } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface WorkProps {
  onSetCursor: (text: string, isHovering: boolean) => void;
}

const groups: { id: string; label: string; kind: Project['kind']; note?: string }[] = [
  { id: 'personal', label: 'PERSONAL PROJECTS', kind: 'personal' },
];

export default function Work({ onSetCursor }: WorkProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.work-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            delay: (i % 3) * 0.08,
            scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' },
          }
        );
      });

      const dots = gsap.utils.toArray<HTMLElement>('.pulse-dot');
      if (dots.length) {
        gsap.to(dots, { scale: 1.25, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-label="Selected projects"
      style={{ backgroundColor: '#101010', padding: 'clamp(60px, 10vw, 80px) 0' }}
    >
      <div style={{ maxWidth: 1440, margin: '0 auto', width: '100%', padding: '0 clamp(20px, 5vw, 40px)' }}>
        {groups.map((group) => (
          <div key={group.id} style={{ marginBottom: 72 }}>
            <h3
              className="work-group-title font-display"
              style={{ marginBottom: group.note ? 8 : 28 }}
            >
              {group.label}
            </h3>
            {group.note && (
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 28, maxWidth: 560 }}>
                {group.note}
              </p>
            )}
            <div className="work-group-grid">
              {projects
                .filter((p) => p.kind === group.kind)
                .map((project) => (
                  <ProjectCard key={project.id} project={project} onSetCursor={onSetCursor} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const titleStyle: CSSProperties = {
  margin: 0,
  fontSize: 'clamp(22px, 2.6vw, 32px)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-1.2px',
  background: 'linear-gradient(120deg, #ff8a00, #f06595)', WebkitBackgroundClip: 'text',
  backgroundClip: 'text', color: 'transparent',
};

function ProjectCard({ project, onSetCursor }: { project: Project; onSetCursor: WorkProps['onSetCursor'] }) {
  const image = getProjectImage(project);
  const domain = project.liveUrl?.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <article
      className="work-card"
      onMouseEnter={() => onSetCursor('VIEW', true)}
      onMouseLeave={() => onSetCursor('', false)}
    >
      {/* Preview */}
      <div
        className="project-image"
        style={{ position: 'relative', aspectRatio: image ? '11/5' : '16/10', overflow: 'hidden', background: '#1a1a1a' }}
      >
        <div
          style={{
            position: 'absolute', top: 20, left: 20, padding: '5px 12px', borderRadius: 999,
            background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 11, letterSpacing: '0.18em',
            textTransform: 'uppercase', border: '1px solid rgba(255,255,255,0.12)', zIndex: 2,
            backdropFilter: 'blur(4px)',
          }}
        >
          {project.badge}
        </div>
        {project.liveUrl && (
          <div
            className="pulse-dot"
            title="Live website"
            style={{
              position: 'absolute', top: 24, right: 20, width: 12, height: 12, borderRadius: '50%',
              background: '#ff6d2f', boxShadow: '0 0 18px rgba(255,109,47,0.45)', zIndex: 2,
            }}
          />
        )}

        {image ? (
          <img
            src={image}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
          />
        ) : (
          /* No screenshot yet – branded placeholder (add src/assets/projects/<id>.png to replace) */
          <div
            role="img"
            aria-label={`${project.title} preview placeholder`}
            style={{
              width: '100%', height: '100%',
              background: `linear-gradient(135deg, ${project.accent}cc 0%, #0a0a0a 85%)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center',
            }}
          >
            <span
              className="font-display"
              style={{ fontSize: 'clamp(14px, 2vw, 20px)', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.22)', textTransform: 'uppercase' }}
            >
              {domain ?? 'Preview coming soon'}
            </span>
          </div>
        )}

        {!image && (
          <>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75) 25%, transparent 100%)', pointerEvents: 'none' }} />
            <h3 className="project-title font-display" style={{ ...titleStyle, position: 'absolute', bottom: 20, left: 20, right: 20 }}>
              {project.title}
            </h3>
          </>
        )}
      </div>

      {/* Meta */}
      <div style={{ padding: '20px 22px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {image && (
          <h3 className="project-title font-display" style={{ ...titleStyle, marginBottom: 12 }}>
            {project.title}
          </h3>
        )}
        <span className="font-mono-label" style={{ color: 'rgba(255,255,255,0.6)' }}>{project.category}</span>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.65, color: 'rgba(255,255,255,0.55)', marginTop: 10 }}>
          {project.description}
        </p>
        {project.role && (
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, lineHeight: 1.5, color: 'rgba(255,255,255,0.75)', marginTop: 10 }}>
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>My role: </span>
            {project.role}
          </p>
        )}

        <ul aria-label={`Technologies used in ${project.title}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: 0, margin: '16px 0 0', listStyle: 'none' }}>
          {project.tech.map((t) => (
            <li key={t} className="tech-chip">{t}</li>
          ))}
        </ul>

        {(project.liveUrl || project.codeUrl) && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'auto', paddingTop: 22 }}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid btn-sm"
                aria-label={`Live website: ${project.title} (opens in a new tab)`}
              >
                Live Website
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-muted"
                aria-label={`GitHub: ${project.title} (opens in a new tab)`}
              >
                <GitHubIcon size={13} />
                GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
