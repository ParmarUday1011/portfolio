import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import aboutAvatar from '../assets/about-avatar.jpeg';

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
    'HTML', 'JavaScript', 'Tailwind CSS', 'CSS', 'Bootstrap', 'React',
    'Firebase', 'Git & GitHub', 'VS Code', 'Responsive Design', 'UI/UX Implementation',
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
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
            className="font-display"
            style={{ fontSize: 'clamp(26px, 3vw, 44px)', fontWeight: 600, lineHeight: 1.15, color: '#FFFFFF', marginBottom: 28 }}
          >
            FRONTEND DEVELOPER – REACT · TAILWIND · RESPONSIVE UI
          </h2>

          <p
            style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.8, color: 'rgba(255,255,255,0.6)', maxWidth: 520, marginBottom: 12 }}
          >
            I'm <strong style={{ color: '#fff' }}>Uday Parmar</strong> — a motivated and detail-oriented Frontend Developer with hands-on
            internship and technical support experience. Skilled in building responsive and user-friendly web
            applications using React.js, JavaScript, HTML, CSS, Bootstrap, and Tailwind CSS.
          </p>
          <p
            style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.8, color: 'rgba(255,255,255,0.6)', maxWidth: 520, marginBottom: 32 }}
          >
            Experienced in frontend development, client-side troubleshooting, and improving user experience. Passionate about learning modern
            web technologies and contributing to team-based projects in professional environments.
          </p>

          {/* Skills chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 40 }}>
            {skills.map((skill) => (
              <span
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
              </span>
            ))}
          </div>

          {/* Contact links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, marginBottom: 36 }}>
            {[
              { label: '📍 Ahmedabad, Gujarat', href: '' },
              { label: '📞 +91-8980744028', href: 'tel:+918980744028' },
              { label: '📧 mr.udayparmar@gmail.com', href: 'mailto:mr.udayparmar@gmail.com' },
              { label: '💼 LinkedIn: uday-parmar', href: 'https://www.linkedin.com/in/uday-parmar-4766aa239/' },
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
            <ArrowRight size={16} />
          </a>
        </div>

        {/* ── Image ── */}
        <div ref={imageRef} className="w-full md:w-[40%]">
          <img
            src={aboutAvatar}
            alt="Uday Parmar"
            style={{ width: '100%', maxHeight: '70vh', objectFit: 'cover', objectPosition: 'center top', borderRadius: 4 }}
          />
        </div>
      </div>
    </section>
  );
}
