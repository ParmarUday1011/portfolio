import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ExternalLink } from 'lucide-react';
import profileAvatar from '../assets/profile-avatar.jpeg';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { LINKS } from '../data/portfolio';

const heroStyles = `
.hero-section { display: flex; flex-direction: column; min-height: 100vh; background-color: #101010; position: relative; overflow: hidden; }
.hero-image { display: block; width: 100%; height: 55vh; position: relative; overflow: hidden; }
.hero-image::before { content: ''; position: absolute; inset: 0; background: linear-gradient(to right, transparent 30%, #101010 100%); pointer-events: none; }
.hero-image::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, #101010 100%); pointer-events: none; }
.hero-image img { width: 100%; height: 100%; object-fit: cover; object-position: left center; display: block; background: #101010; }
.hero-text { width: 100%; max-width: 760px; margin: 0 auto; padding: clamp(24px, 5vw, 48px); display: flex; flex-direction: column; justify-content: center; position: relative; z-index: 2; }
.hero-roles { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; color: rgba(255,255,255,0.72); margin-bottom: 22px; font-size: 11px; letter-spacing: 0.15em; }
.hero-roles .sep { color: rgba(255,255,255,0.3); }
@media (min-width: 768px) {
  .hero-section { flex-direction: row; }
  .hero-section > * { min-width: 0; }
  .hero-image { width: 52%; min-width: 0; height: 100vh; }
  .hero-text { width: 48%; margin: 0 0 0 auto; }
}
`;

const roles = ['Web Developer', 'WordPress Developer', 'Frontend Developer'];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const titleLines = titleRef.current?.querySelectorAll('.title-line');
      if (titleLines) {
        gsap.fromTo(
          titleLines,
          { x: 80, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.3 }
        );
      }
      gsap.fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.4 });
      gsap.fromTo(bodyRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.5 });
      gsap.fromTo(actionsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.6 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <style>{heroStyles}</style>
      <section ref={sectionRef} id="hero" className="hero-section" aria-labelledby="hero-heading">
        <div className="hero-image">
          <img
            src={profileAvatar}
            alt="Portrait of Uday Parmar, Web Developer from Ahmedabad"
            width={1599}
            height={1599}
            fetchPriority="high"
            decoding="async"
          />
        </div>

        {/* ── RIGHT: Text content ── */}
        <div className="hero-text">
          {/* Roles */}
          <p ref={subtitleRef} className="font-mono-label hero-roles">
            {roles.map((role, i) => (
              <span key={role} style={{ display: 'inline-flex', gap: 12, alignItems: 'center' }}>
                {role}
                {i < roles.length - 1 && <span className="sep" aria-hidden="true">|</span>}
              </span>
            ))}
          </p>

          {/* Name */}
          <h1
            id="hero-heading"
            ref={titleRef}
            className="font-display"
            style={{ margin: 0 }}
          >
            {['UDAY', 'PARMAR'].map((word) => (
              <span
                key={word}
                className="title-line"
                style={{
                  display: 'block',
                  fontSize: 'clamp(44px, 6.4vw, 108px)',
                  fontWeight: 700,
                  lineHeight: 0.95,
                  letterSpacing: '-2px',
                  color: '#FFFFFF',
                }}
              >
                {word}
              </span>
            ))}
          </h1>

          {/* Body */}
          <p
            ref={bodyRef}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              lineHeight: 1.75,
              color: 'rgba(255,255,255,0.72)',
              maxWidth: 640,
              marginTop: 28,
            }}
          >
            I'm Uday Parmar, a Web Developer based in Ahmedabad, Gujarat. I specialize in WordPress
            development, Elementor, responsive website design, frontend development and SEO optimization.
            I enjoy building modern, user-friendly and performance-focused websites.
          </p>

          {/* Actions */}
          <div ref={actionsRef} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginTop: 36 }}>
            <button type="button" onClick={scrollToWork} className="btn">
              Explore My Work
              <ArrowDown size={14} aria-hidden="true" />
            </button>
            <a href={LINKS.resume} target="_blank" rel="noopener noreferrer" className="btn btn-solid" aria-label="View resume (opens in a new tab)">
              View Resume
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="Uday Parmar on LinkedIn (opens in a new tab)"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="Uday Parmar on GitHub (opens in a new tab)"
            >
              <GitHubIcon size={18} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
