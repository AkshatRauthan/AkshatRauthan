import React from 'react';
import { Link } from 'react-router-dom';
import { SpidermanLogo } from '../../components/SpidermanLogo';
import { trackEvent } from '../../../lib/analytics';

type CardImgStyle = {
  width: number;
  height: number;
  left?: string | number;
  right?: string | number;
  top?: string | number;
  bottom?: string | number;
  objectPosition?: string;
  transform?: string;
};

/* ─── Resume Card Data ─── */
const CARDS: Record<string, { cls: string; tag: string; title: string; sub: string; img: string; imgStyle: CardImgStyle; hoverContent?: string }> = {
  c1: {
    cls: 'c1',
    tag: 'Identity',
    title: 'Who Am I',
    sub: 'Short · Strong · Focused',
    img: '/who_am_i.webp',
    imgStyle: {
      width: 360,
      height: 395,
      right: -18,
      bottom: -14,
      objectPosition: 'right bottom',
      transform: 'rotate(-3deg)',
    },
    hoverContent: 'Ex-Founding Engineer at TradyLytics · Backend, Systems & Full-Stack Engineer · Node.js, TypeScript, Go, C++, Kafka, Docker, AI/ML.'
  },
  c2: {
    cls: 'c2',
    tag: 'Showcase',
    title: 'Projects',
    sub: 'Featured · Sagas',
    img: '/projects.webp',
    imgStyle: {
      width: 290,
      height: 260,
      left: -8,
      bottom: -4,
      objectPosition: 'left bottom',
      transform: 'rotate(1deg)',
    },
    hoverContent: 'Check here to see my projects and side quests. Most are completed, some are in progress, others have just been initialized, and some exist only as sketches and ideas.'
  },
  c3: {
    cls: 'c3',
    tag: 'Arsenal',
    title: 'Tech Skills',
    sub: 'Backend · Systems · Full Stack · AI',
    img: '/skills.webp',
    imgStyle: {
      width: 300,
      height: 300,
      left: '50%',
      bottom: -22,
      objectPosition: 'center bottom',
      transform: 'rotate(-2deg)',
    },
    hoverContent: 'The technical arsenal I’ve mastered across distributed backends, Linux systems programming, full-stack web, and applied AI/ML.'
  },
  c4: {
    cls: 'c4',
    tag: 'Journey',
    title: 'Experience',
    sub: 'Directing · Producing',
    img: '/experience.webp',
    imgStyle: {
      width: 340,
      height: 340,
      left: -6,
      bottom: 0,
      objectPosition: 'left bottom',
      transform: 'rotate(1deg)',
    },
    hoverContent: "My journey into tech and project creation. Explore the hurdles I faced, the new topics I mastered, and the behind-the-scenes insights I gained along the way."
  },
  c5: {
    cls: 'c5',
    tag: 'Contact',
    title: 'Connect',
    sub: 'GitHub · LinkedIn · Web',
    img: '/connection.webp',
    imgStyle: {
      width: 320,
      height: 320,
      right: -22,
      bottom: -16,
      objectPosition: 'right bottom',
      transform: 'rotate(-2deg)',
    },
    hoverContent: "Let’s connect across the web and create a network that spans the digital multiverse."
  },
};

function buildCardImgStyle(style: CardImgStyle, isMobile: boolean): React.CSSProperties {
  const scale = isMobile ? 0.7 : 1;
  const width = Math.round(style.width * scale);
  const height = Math.round(style.height * scale);

  return {
    width: `${width}px`,
    height: `${height}px`,
    left: style.left,
    right: style.right,
    top: style.top,
    bottom: style.bottom,
    marginLeft: style.left === '50%' ? -width / 2 : undefined,
    marginTop: style.top === '50%' ? -height / 2 : undefined,
    objectPosition: style.objectPosition,
    transform: style.transform,
  };
}

const DESKTOP_LAYOUT = [
  { ids: ['c1'], w: [1] },
  { ids: ['c2', 'c4'], w: [0.42, 0.58] },
  { ids: ['c3', 'c5'], w: [0.46, 0.54] },
];

const MOBILE_LAYOUT = [
  { ids: ['c1', 'c5'], w: [0.52, 0.48] },
  { ids: ['c2', 'c3', 'c4'], w: [0.30, 0.36, 0.34] },
];

const SECTION_MAP: Record<string, string> = {
  c1: 'sec-about',
  c2: 'sec-projects',
  c3: 'sec-skills',
  c4: 'sec-experience',
  c5: 'sec-connect',
};

interface IntroSectionProps {
  isMobile: boolean;
}

export function IntroSection({ isMobile }: IntroSectionProps) {
  const layout = isMobile ? MOBILE_LAYOUT : DESKTOP_LAYOUT;

  return (
    <section className="sp-section" style={{ background: '#0C0C0D', zIndex: 10 }}>
      {/* Visually hidden h1 for search engines to index target names/keywords */}
      <h1 className="sr-only" style={{ position: 'absolute', width: '1px', height: '1px', padding: '0', margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: '0' }}>
        Akshat Rauthan Portfolio — Backend, Systems &amp; Full-Stack Engineer
      </h1>
      <header className="sp-header">
        i'm
        <SpidermanLogo />
        <Link to="/404" className="sp-header-tag cursor-pointer hover:opacity-80 transition-opacity" style={{ textDecoration: 'none' }}>
          The Web-Slinger · Portfolio
        </Link>
      </header>
      <div className="sp-grid">
        {layout.map((colDef, ci) => (
          <div key={ci} className="sp-col">
            {colDef.ids.map((id, i) => {
              const d = CARDS[id];
              return (
                <div
                  key={id}
                  className={`sp-card ${d.cls}`}
                  style={{ flex: `${colDef.w[i]} 0 0` }}
                  onClick={() => {
                    document.getElementById(SECTION_MAP[id])?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <div className="sp-card-overlay" />
                  {id === 'c5' && (
                    <a
                      href={(import.meta.env.VITE_RESUME_URL as string) || 'https://akshatrauthan.github.io/Dev-Akshat-Resumes/AkshatRauthan.pdf'}
                      target="_blank"
                      rel="noopener noreferrer"
                      download="Akshat_Rauthan_Resume.pdf"
                      onClick={(e) => {
                        e.stopPropagation();
                        trackEvent('resume_download', { location: 'intro_grid_card' });
                      }}
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        zIndex: 20,
                        background: '#FFE600',
                        color: '#000',
                        border: '2px solid #000',
                        borderRadius: '4px',
                        padding: '4px 8px',
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: '11px',
                        letterSpacing: '1px',
                        boxShadow: '2px 2px 0 #000',
                        cursor: 'pointer',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        transition: 'transform 0.1s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <span>RESUME</span>
                      <span>⬇</span>
                    </a>
                  )}
                  {d.img && (
                    <img
                      src={d.img}
                      alt={d.title}
                      className="sp-card-img-bg"
                      style={buildCardImgStyle(d.imgStyle, isMobile)}
                    />
                  )}
                  <div className="sp-card-body">
                    <div className="sp-card-tag">{d.tag}</div>
                    <div className="sp-card-title">{d.title}</div>
                    <div className="sp-card-sub">{d.sub}</div>
                  </div>
                  {d.hoverContent && (
                    <div className="sp-card-hover-content">
                      {d.hoverContent}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}