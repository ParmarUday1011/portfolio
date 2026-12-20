import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { LINKS, PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface ContactProps {
  onSetCursor: (text: string, isHovering: boolean) => void;
}

const detailStyle = { fontFamily: "'Inter', sans-serif", fontSize: 14, color: 'rgba(255,255,255,0.55)', textDecoration: 'none' } as const;

export default function Contact({ onSetCursor }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const detailsRef = useRef<HTMLUListElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' } });
      gsap.fromTo([bodyRef.current, detailsRef.current, actionsRef.current], { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.15, scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', toggleActions: 'play none none none' } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const hover = (isHovering: boolean) => () => onSetCursor('', isHovering);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      style={{ minHeight: '100vh', backgroundColor: '#101010', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'clamp(60px, 10vw, 120px) clamp(16px, 4vw, 20px)', textAlign: 'center' }}
    >
      <h2
        id="contact-heading"
        ref={headingRef}
        className="font-display"
        style={{ fontSize: 'clamp(36px, 8vw, 120px)', fontWeight: 700, lineHeight: 0.95, letterSpacing: '-3.6px', color: '#FFFFFF', marginBottom: 32 }}
      >
        LET'S WORK<br />TOGETHER
      </h2>
      <p ref={bodyRef} style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.6, color: 'rgba(255, 255, 255, 0.6)', marginBottom: 28, maxWidth: 560 }}>
        I'm currently working as a Web Developer and open to professional networking, collaborations and interesting web development opportunities.
      </p>

      <ul
        ref={detailsRef}
        style={{ listStyle: 'none', padding: 0, margin: '0 0 44px', display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}
      >
        <li style={{ ...detailStyle, color: '#FFFFFF', fontWeight: 500 }}>{PROFILE.name}</li>
        <li style={detailStyle}>📍 {PROFILE.location}</li>
        <li>
          <a href={LINKS.email} style={detailStyle} onMouseEnter={hover(true)} onMouseLeave={hover(false)}>
            ✉️ {PROFILE.email}
          </a>
        </li>
        <li>
          <a href={PROFILE.phoneHref} style={detailStyle} onMouseEnter={hover(true)} onMouseLeave={hover(false)}>
            📞 {PROFILE.phone}
          </a>
        </li>
      </ul>

      <div ref={actionsRef} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14 }}>
        <a href={LINKS.email} className="btn btn-solid" style={{ padding: '18px 32px', fontSize: 13 }} onMouseEnter={hover(true)} onMouseLeave={hover(false)}>
          <Mail size={15} aria-hidden="true" />
          Email Me
        </a>
        <a
          href={LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          style={{ padding: '18px 32px', fontSize: 13 }}
          onMouseEnter={hover(true)}
          onMouseLeave={hover(false)}
          aria-label="LinkedIn (opens in a new tab)"
        >
          <LinkedInIcon size={15} />
          LinkedIn
        </a>
        <a
          href={LINKS.githubContact}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          style={{ padding: '18px 32px', fontSize: 13 }}
          onMouseEnter={hover(true)}
          onMouseLeave={hover(false)}
          aria-label="GitHub (opens in a new tab)"
        >
          <GitHubIcon size={15} />
          GitHub
        </a>
      </div>
    </section>
  );
}
