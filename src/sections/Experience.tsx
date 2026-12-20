import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  link: string;
  period: string;
  type?: string;
  current?: boolean;
  points: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: 'Web Developer (WordPress Developer)',
    company: 'Keyanna Technology',
    location: 'Ahmedabad, Gujarat',
    // TODO: confirm https before publishing
    link: 'https://keyannatech.com',
    period: '2026 – Present',
    current: true,
    points: [
      'Developing and maintaining responsive WordPress websites using Elementor.',
      'Converting design concepts into functional website pages.',
      'Managing website content and frontend improvements.',
      'Performing on-page SEO optimization using Rank Math.',
      'Working with Google Search Console for website indexing and search performance monitoring.',
      'Handling website hosting and SSL-related configurations.',
      'Troubleshooting website issues and maintaining website functionality.',
    ],
  },
  {
    role: 'FrontEnd Developer',
    company: 'MK Soft Service',
    location: 'Remote / Ahmedabad',
    link: '',
    period: 'April 2023 – June 2023',
    type: 'CONTRACT',
    points: [
      'Worked on frontend web design using HTML, CSS, and Bootstrap.',
      'Built a complete company website covering services, production work and activities.',
      'Designed sections including About Us, Services, Contact, and Photo Gallery.',
      'Improved skills in creating clean, structured, responsive and user-friendly web pages.',
    ],
  },
  {
    role: 'Network Support Executive',
    company: 'VIS Technoserve Pvt. Ltd., Gandhidham',
    location: 'Gandhidham',
    link: 'https://www.vistechno.com/',
    period: 'August 2024 – January 2025',
    type: 'FULL-TIME',
    points: [
      'Provided on-site networking support and troubleshooting for client companies.',
      'Managed and maintained networking devices such as routers, switches, and network connections.',
      'Assisted in network setup, configuration, and basic system maintenance.',
      'Visited client locations to resolve connectivity and networking-related issues.',
      'Collaborated with the technical team to ensure smooth and stable network operations.',
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" aria-labelledby="experience-heading" style={{ backgroundColor: '#101010', padding: 'clamp(60px, 10vw, 80px) 0', minHeight: '100vh', alignItems: 'center', display: 'flex' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 clamp(20px, 5vw, 40px)', width: '100%' }}>
        <div className="font-mono-label" style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 16 }}>WORK HISTORY</div>
        <h2 id="experience-heading" className="font-display" style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 700, color: '#FFFFFF', marginBottom: 80, letterSpacing: '-2px' }}>
          EXPERIENCE
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              ref={(el) => { itemRefs.current[i] = el; }}
              className="exp-row"
            >
              {/* Left: Meta */}
              <div>
                {exp.type && (
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 9, textTransform: 'uppercase' as const, letterSpacing: '0.1em',
                      color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.15)',
                      padding: '4px 10px', display: 'inline-block', marginBottom: 16,
                    }}
                  >
                    {exp.type}
                  </span>
                )}
                {exp.current && (
                  <span
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 9, textTransform: 'uppercase' as const, letterSpacing: '0.1em',
                      color: '#ff8a00', border: '1px solid rgba(255,138,0,0.45)',
                      padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: 6,
                      marginBottom: 16, marginLeft: exp.type ? 8 : 0,
                    }}
                  >
                    <span aria-hidden="true" style={{ width: 6, height: 6, borderRadius: '50%', background: '#ff6d2f', boxShadow: '0 0 10px rgba(255,109,47,0.6)' }} />
                    Currently Working
                  </span>
                )}
                <div className="font-mono-label" style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 8, fontSize: 10 }}>
                  {exp.period}
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.5 }}>
                  {exp.link ? (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.25)', paddingBottom: 1, transition: 'color 0.2s' }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.7)'; }}
                    >
                      {exp.company}
                    </a>
                  ) : (
                    <span style={{ color: 'rgba(255,255,255,0.5)' }}>{exp.company}</span>
                  )}
                  <span style={{ color: 'rgba(255,255,255,0.3)', display: 'block', fontSize: 12, marginTop: 4 }}>
                    📍 {exp.location}
                  </span>
                </div>
              </div>

              {/* Right: Content */}
              <div>
                <h3 className="font-display" style={{ fontSize: 'clamp(20px, 2vw, 28px)', fontWeight: 600, color: '#FFFFFF', marginBottom: 24, letterSpacing: '-0.5px' }}>
                  {exp.role}
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {exp.points.map((point, j) => (
                    <li key={j} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <span style={{ color: 'rgba(255,255,255,0.3)', marginTop: 2, flexShrink: 0, fontSize: 12 }}>—</span>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.6, color: 'rgba(255,255,255,0.6)' }}>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }} />
        </div>
      </div>
    </section>
  );
}
