import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink } from 'lucide-react';
import aboutAvatar from '../assets/about-avatar.jpeg';
import { LINKS, PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { x: -60, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' } }
      );
      gsap.fromTo(
        imageRef.current,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const skills = [
    'WordPress Website Development',
    'Elementor Page Building',
    'Frontend Development',
    'Responsive Web Design',
    'On-Page SEO Optimization',
    'Website Hosting and SSL',
    'Google Search Console',
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      style={{ backgroundColor: '#101010', padding: '100px 0', minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      <div
        style={{ maxWidth: 1440, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', padding: '0 clamp(20px, 5vw, 40px)' }}
        className="flex-col md:flex-row gap-10 md:gap-20"
      >
        {/* ── Text ── */}
        <div ref={textRef} className="w-full md:w-[55%]">
          <div className="font-mono-label" style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 24 }}>
            ABOUT ME
          </div>

          <h2
            id="about-heading"
            className="font-display"
            style={{ fontSize: 'clamp(26px, 3vw, 44px)', fontWeight: 600, lineHeight: 1.15, color: '#FFFFFF', marginBottom: 28 }}
          >
            WEB DEVELOPER – WORDPRESS · ELEMENTOR · FRONTEND
          </h2>

          <p
            style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.8, color: 'rgba(255,255,255,0.6)', maxWidth: 520, marginBottom: 12 }}
          >
            I'm <strong style={{ color: '#fff' }}>Uday Parmar</strong>, a Web Developer currently working at Keyanna Technology in
            Ahmedabad. I build and maintain responsive WordPress websites with Elementor, and add custom HTML, CSS and
            JavaScript where a page builder needs more.
          </p>
          <p
            style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.8, color: 'rgba(255,255,255,0.6)', maxWidth: 520, marginBottom: 32 }}
          >
            Alongside development, I handle on-page SEO with Rank Math, monitor search performance in Google Search Console,
            and manage hosting and SSL so websites stay fast, secure and easy to find.
          </p>

          {/* Skills chips */}
          <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 40, padding: 0, listStyle: 'none' }}>
            {skills.map((skill) => (
              <li
                key={skill}
                style={{
                  fontFamily: "'Space Mono', monospace", fontSize: 10, textTransform: 'uppercase',
                  letterSpacing: '0.08em', border: '1px solid rgba(255,255,255,0.2)',
                  padding: '6px 12px', color: 'rgba(255,255,255,0.7)', borderRadius: 2,
                  transition: 'border-color 0.2s, color 0.2s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.6)';
                  (e.currentTarget as HTMLElement).style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)';
                  (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.7)';
                }}
              >
                {skill}
              </li>
            ))}
          </ul>

          {/* Contact links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, marginBottom: 36 }}>
            {[
              { label: `📍 ${PROFILE.location}`, href: '' },
              { label: `📞 ${PROFILE.phone}`, href: PROFILE.phoneHref },
              { label: `📧 ${PROFILE.email}`, href: LINKS.email },
              { label: '💼 LinkedIn: uday-parmar', href: LINKS.linkedin },
            ].map((item) => (
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'color 0.2s', cursor: 'pointer' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'; }}
                >
                  {item.label}
                </a>
              ) : (
                <span key={item.label} style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                  {item.label}
                </span>
              )
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20 }}>
            <a href={LINKS.resume} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-sm" aria-label="View resume (opens in a new tab)">
              View Resume
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2"
              style={{
                fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500,
                color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em',
                textDecoration: 'none', cursor: 'pointer',
              }}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              GET IN TOUCH
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* ── Image ── */}
        <div ref={imageRef} className="w-full md:w-[40%]">
          <img
            src={aboutAvatar}
            alt="Uday Parmar, Web Developer at Keyanna Technology"
            loading="lazy"
            decoding="async"
            width={1599}
            height={1599}
            style={{ width: '100%', maxHeight: '70vh', objectFit: 'cover', objectPosition: 'center top', borderRadius: 4 }}
          />
        </div>
      </div>
    </section>
  );
}
