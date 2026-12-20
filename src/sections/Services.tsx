import { useEffect, useRef } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Code2, LayoutTemplate, SearchCheck, ServerCog } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ServiceFeature {
  title: string;
  description: string;
  Icon: LucideIcon;
  tags: string[];
}

const services: ServiceFeature[] = [
  {
    title: 'WORDPRESS WEBSITE DEVELOPMENT',
    description: 'Responsive and professional WordPress websites using Elementor.',
    Icon: LayoutTemplate,
    tags: ['WordPress', 'Elementor'],
  },
  {
    title: 'FRONTEND DEVELOPMENT',
    description: 'Modern and responsive interfaces using HTML, CSS, JavaScript and React.',
    Icon: Code2,
    tags: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'SEO OPTIMIZATION',
    description: 'On-page SEO, Rank Math configuration and Google Search Console monitoring.',
    Icon: SearchCheck,
    tags: ['Rank Math', 'Search Console'],
  },
  {
    title: 'WEBSITE MAINTENANCE & HOSTING',
    description: 'Website updates, hosting management, SSL and technical troubleshooting.',
    Icon: ServerCog,
    tags: ['Hosting', 'SSL', 'Troubleshooting'],
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' } });
      const cards = cardsRef.current?.querySelectorAll('.service-card');
      if (cards) {
        gsap.fromTo(cards, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: cardsRef.current, start: 'top 85%', toggleActions: 'play none none none' } });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      style={{ backgroundColor: '#FAF7F2', padding: 'clamp(60px, 10vw, 100px) 0' }}
    >
      <div style={{ maxWidth: 1440, margin: '0 auto', width: '100%', padding: '0 clamp(20px, 5vw, 40px)' }}>
        <h2
          id="services-heading"
          ref={headingRef}
          className="text-center font-display"
          style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 700, color: '#0F0F0F', marginBottom: 'clamp(40px, 8vw, 80px)' }}
        >
          WHAT I DO
        </h2>

        <ul
          ref={cardsRef}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 24, listStyle: 'none', padding: 0, margin: 0 }}
        >
          {services.map(({ title, description, Icon, tags }) => (
            <li
              key={title}
              className="service-card"
              style={{
                background: 'linear-gradient(145deg, #161616 0%, #0a0a0a 100%)',
                border: '1px solid rgba(255,255,255,0.03)',
                padding: '28px 24px',
                minHeight: 260,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: 12,
              }}
            >
              <div>
                <div
                  style={{
                    width: 44, height: 44, borderRadius: 10, marginBottom: 22,
                    background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ff8a00',
                  }}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="font-display" style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', letterSpacing: '-0.3px', marginBottom: 12, lineHeight: 1.25 }}>
                  {title}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.6, color: 'rgba(255,255,255,0.6)' }}>
                  {description}
                </p>
              </div>

              <ul style={{ display: 'flex', gap: 6, marginTop: 20, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
                {tags.map((tag) => (
                  <li key={tag} className="tech-chip">{tag}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
