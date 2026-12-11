import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Zap, Server, Database, Layers } from 'lucide-react';
import { useStickyBottomOffset } from '../../hooks/useStickyBottomOffset';

const TRADYLYTICS_METRICS = [
  { label: 'USERS SERVED', value: '1,000+', icon: Zap, accent: '#FFE600' },
  { label: 'API LATENCY', value: '-30%', icon: Server, accent: '#00B7FF' },
  { label: 'BROKERAGES', value: '10+ LIVE', icon: Database, accent: '#4ADE80' },
  { label: 'TEAM SIZE', value: '4 ENG', icon: Layers, accent: '#E23636' },
];

const TRADYLYTICS_HIGHLIGHTS = [
  'Primary owner of the backend infrastructure for a trading analytics platform serving 1k+ users, working in a 4-person engineering team: designed services, databases, and third-party integrations end to end.',
  'Led the migration of the legacy JavaScript codebase to TypeScript and re-architected the backend into two services, eliminating logic duplicated across multiple places.',
  'Redesigned the database schema to pre-calculate rolling trade metrics, reducing API response time by 30%.',
  'Integrated 10+ third-party brokerage platforms leveraging Webhooks and WebSockets to build a centralized real-time portfolio dashboard covering equity, futures, options, and crypto investments.',
  'Built a multi-tenant B2B platform for trading schools, enabling institutional partners to provision student access and monitor cohort portfolios via a centralized admin portal integrated with AI journaling.',
];

const TRADYLYTICS_STACK = [
  'Node.js',
  'TypeScript',
  'JavaScript',
  'FastAPI',
  'Python',
  'MongoDB',
  'Redis',
  'Docker',
  'WebSockets',
  'Webhooks',
];

export function WorkExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyTop = useStickyBottomOffset(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="sec-work-experience"
      className="sp-section sp-sticky !h-auto"
      style={{
        background: '#0b0f17',
        color: '#fff',
        zIndex: 40,
        top: stickyTop,
        minHeight: '110vh',
        paddingBottom: '10vh',
        border: '5px solid #00B7FF',
        boxSizing: 'border-box',
      }}
    >
      {/* Subtle blueprint grid */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(0,183,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,183,255,0.04) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Full-screen Spider-Web Strands */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
          opacity: 0.14,
        }}
      >
        <g stroke="#00B7FF" strokeWidth="1.2" fill="none">
          {/* Top-right anchor web */}
          <line x1="1440" y1="0" x2="980" y2="340" />
          <line x1="1440" y1="0" x2="1080" y2="460" />
          <line x1="1440" y1="0" x2="1240" y2="520" />
          <line x1="1440" y1="0" x2="900" y2="160" />
          <line x1="1440" y1="0" x2="1390" y2="540" />
          <path d="M 1340 0 Q 1345 75 1375 130 Q 1410 155 1440 160" />
          <path d="M 1220 0 Q 1240 135 1295 235 Q 1365 280 1440 295" />
          <path d="M 1080 0 Q 1125 210 1210 350 Q 1315 415 1440 435" />
          <path d="M 940 0 Q 1005 285 1125 460 Q 1265 540 1440 565" />

          {/* Bottom-left anchor web */}
          <line x1="0" y1="900" x2="420" y2="580" />
          <line x1="0" y1="900" x2="320" y2="460" />
          <line x1="0" y1="900" x2="180" y2="410" />
          <line x1="0" y1="900" x2="500" y2="760" />
          <path d="M 0 760 Q 70 765 120 795 Q 145 835 150 900" />
          <path d="M 0 620 Q 140 640 230 700 Q 280 785 295 900" />
          <path d="M 0 470 Q 210 510 345 605 Q 415 735 440 900" />

          {/* Cross-screen silk strands */}
          <path d="M 0 180 Q 720 260 1440 120" strokeOpacity="0.6" />
          <path d="M 0 720 Q 680 620 1440 780" strokeOpacity="0.5" />
        </g>
      </svg>

      <div className="sp-section-bg-text" style={{ color: 'rgba(255,255,255,0.04)' }}>
        Issue #03
      </div>

      <div className="sp-section-content" style={{ display: 'block', padding: '80px 10%', position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <div className="mb-10">
          <span
            className="sp-section-intro"
            style={{ color: '#00B7FF' }}
          >
            FIELD MISSIONS
          </span>
          <h2 className="sp-section-title">WORK<br />EXPERIENCE</h2>
          <p className="sp-section-desc" style={{ maxWidth: '560px', marginBottom: 0 }}>
            Real-world production systems shipped under pressure — owning backend architecture,
            real-time brokerage pipelines, and multi-tenant scale.
          </p>
        </div>

        {/* Tradylytics Comic Dossier Card */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          style={{
            background: '#fff',
            color: '#111',
            border: '4px solid #111',
            borderRadius: '6px',
            boxShadow: '10px 10px 0 #00B7FF',
            overflow: 'hidden',
          }}
        >
          {/* Top Comic Banner */}
          <div
            style={{
              background: '#E23636',
              color: '#fff',
              borderBottom: '4px solid #111',
              padding: '18px 24px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '6px',
                  background: '#fff',
                  border: '2.5px solid #111',
                  boxShadow: '3px 3px 0 #111',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '6px',
                  flexShrink: 0,
                }}
              >
                <img
                  src="/tradylytics-logo.svg"
                  alt="TradyLytics Logo"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div>
                <span
                  style={{
                    display: 'block',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#FFE600',
                  }}
                >
                  ISSUE #03 · EX-FOUNDING ENGINEER · PRODUCTION BACKEND OWNER
                </span>
                <h3
                  style={{
                    fontFamily: "'Bangers', 'Bebas Neue', cursive",
                    fontSize: 'clamp(26px, 3vw, 36px)',
                    letterSpacing: '1.2px',
                    margin: 0,
                    lineHeight: 1.05,
                  }}
                >
                  TradyLytics — Ex-Founding Engineer (SDE Intern)
                </h3>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
              <a
                href="https://www.tradylytics.in"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '15px',
                  letterSpacing: '1.5px',
                  background: '#FFE600',
                  color: '#111',
                  padding: '6px 14px',
                  borderRadius: '4px',
                  border: '2px solid #111',
                  boxShadow: '3px 3px 0 #111',
                  textDecoration: 'none',
                }}
              >
                tradylytics.in
                <ExternalLink size={14} />
              </a>
              <span
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '15px',
                  letterSpacing: '2px',
                  background: '#111',
                  color: '#fff',
                  padding: '6px 14px',
                  borderRadius: '4px',
                  border: '2px solid #FFE600',
                }}
              >
                JULY 2025 – AUG 2026
              </span>
            </div>
          </div>

          {/* Impact Metrics Strip */}
          <div
            className="grid grid-cols-2 lg:grid-cols-4"
            style={{ borderBottom: '3px solid #111', background: '#f6f6f6' }}
          >
            {TRADYLYTICS_METRICS.map((m, idx) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  style={{
                    padding: '16px 20px',
                    borderRight: idx < TRADYLYTICS_METRICS.length - 1 ? '2px solid rgba(0,0,0,0.12)' : 'none',
                    borderBottom: '1px solid rgba(0,0,0,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '4px',
                      background: m.accent,
                      border: '2px solid #111',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#111',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <span
                      style={{
                        display: 'block',
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '10px',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        color: '#666',
                      }}
                    >
                      {m.label}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Bangers', 'Bebas Neue', cursive",
                        fontSize: '24px',
                        color: '#111',
                        lineHeight: 1.05,
                      }}
                    >
                      {m.value}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Key Contributions & Tech Stack */}
          <div style={{ padding: '24px 28px' }}>
            {/* Brief company overview */}
            <div
              style={{
                background: '#f8fafc',
                borderLeft: '4px solid #00B7FF',
                padding: '12px 16px',
                marginBottom: '20px',
                borderRadius: '0 4px 4px 0',
              }}
            >
              <span
                style={{
                  display: 'block',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#0284c7',
                  marginBottom: '4px',
                }}
              >
                About TradyLytics
              </span>
              <p
                style={{
                  margin: 0,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '14px',
                  lineHeight: 1.55,
                  color: '#222',
                }}
              >
                TradyLytics (<a href="https://www.tradylytics.in" target="_blank" rel="noopener noreferrer" style={{ color: '#E23636', fontWeight: 700, textDecoration: 'underline' }}>tradylytics.in</a>) is an AI-powered trading journal and analytics platform for Indian traders—automatically syncing trades across stocks, futures, options, and crypto to deliver real-time portfolio tracking, performance analytics, and AI-driven insights.
              </p>
            </div>

            <h4
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#111',
                marginBottom: '14px',
              }}
            >
              Mission Breakdown &amp; Engineering Impact
            </h4>

            <ul style={{ margin: '0 0 22px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {TRADYLYTICS_HIGHLIGHTS.map((item, i) => (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '14.5px',
                    lineHeight: 1.6,
                    color: '#222',
                  }}
                >
                  <span style={{ color: '#E23636', fontWeight: 900, marginTop: '1px', flexShrink: 0 }}>▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div style={{ borderTop: '2px dashed rgba(0,0,0,0.16)', paddingTop: '16px' }}>
              <span
                style={{
                  display: 'block',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#555',
                  marginBottom: '10px',
                }}
              >
                Production Tech Stack
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {TRADYLYTICS_STACK.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '12px',
                      fontWeight: 700,
                      padding: '4px 11px',
                      background: '#f2f2f2',
                      color: '#111',
                      border: '2px solid #111',
                      borderRadius: '3px',
                      boxShadow: '2px 2px 0 #111',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
