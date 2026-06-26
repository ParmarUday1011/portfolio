import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import profileAvatar from '../assets/profile-avatar.jpeg';

const heroStyles = `
.hero-section { display: flex; flex-direction: column; min-height: 100vh; background-color: #101010; position: relative; overflow: hidden; }
.hero-image { display: block; width: 100%; height: 55vh; position: relative; overflow: hidden; }
.hero-image::before { content: ''; position: absolute; inset: 0; background: linear-gradient(to right, transparent 30%, #101010 100%); pointer-events: none; }
.hero-image::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, #101010 100%); pointer-events: none; }
.hero-image img { width: 100%; height: 100%; object-fit: cover; object-position: left center; display: block; background: #101010; }
.hero-text { width: 100%; max-width: 760px; margin: 0 auto; padding: clamp(24px, 5vw, 48px); display: flex; flex-direction: column; justify-content: center; position: relative; z-index: 2; }
.hero-text .font-mono-label { color: rgba(255,255,255,0.72); margin-bottom: 22px; font-size: 11px; letter-spacing: 0.15em; }
@media (min-width: 768px) {
  .hero-section { flex-direction: row; }
  .hero-section > * { min-width: 0; }
  .hero-image { width: 52%; min-width: 0; height: 100vh; }
  .hero-text { width: 48%; margin: 0 0 0 auto; }
}
`;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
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
      gsap.fromTo(bodyRef.current,    { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.5 });
      gsap.fromTo(ctaRef.current,     { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.6 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <style>{heroStyles}</style>
      <section
        ref={sectionRef}
        id="hero"
        className="hero-section"
      >
      <div className="hero-image">
        <img
          src={profileAvatar}
          alt="Uday Parmar"
        />
      </div>

      {/* ── RIGHT: Text content ── */}
      <div
        className="hero-text"
      >
        {/* Label */}
          <div
            ref={subtitleRef}
            className="font-mono-label"
            style={{ color: 'rgba(255,255,255,0.72)', marginBottom: 22, fontSize: 11, letterSpacing: '0.15em' }}
          >
            FRONTEND DEVELOPER
          </div>

        {/* Title */}
        <div ref={titleRef}>
          {['BUILDING', 'PIXEL-PERFECT', 'INTERFACES'].map((word) => (
            <div
              key={word}
              className="title-line font-display"
              style={{
                fontSize: 'clamp(28px, 4.2vw, 72px)',
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: '-2px',
                color: '#FFFFFF',
              }}
            >
              {word}
            </div>
          ))}
        </div>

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
          I'm Uday Parmar — a Frontend Developer specialising in React.js, JavaScript,
          Tailwind CSS and responsive, user-friendly interfaces. I build modern web
          experiences and interactive UIs focused on performance and accessibility.
        </p>

        {/* CTA */}
        <button
          ref={ctaRef}
          onClick={scrollToWork}
          className="flex items-center gap-3 bg-transparent"
          style={{
            border: '1px solid #FFFFFF',
            padding: '14px 28px',
            color: '#FFFFFF',
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            cursor: 'pointer',
            marginTop: 36,
            alignSelf: 'flex-start',
            transition: 'background-color 0.3s, color 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#FFFFFF';
            e.currentTarget.style.color = '#101010';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#FFFFFF';
          }}
        >
          VIEW MY WORK
          <ArrowDown size={14} />
        </button>
      </div>
    </section>
    </>
  );
}
