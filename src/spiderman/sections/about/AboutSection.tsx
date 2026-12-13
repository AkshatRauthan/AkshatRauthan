import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { trackEvent } from '../../../lib/analytics';
import RevealCanvas from '../../components/RevealCanvas';
import { SpidermanLogo } from '../../components/SpidermanLogo';

export const NAV_ITEMS = [
  { label: 'About', targetId: 'sec-about' },
  { label: 'Origin', targetId: 'sec-experience' },
  { label: 'Experience', targetId: 'sec-work-experience' },
  { label: 'Projects', targetId: 'sec-projects' },
  { label: 'Skills', targetId: 'sec-skills' },
  { label: 'Connect', targetId: 'sec-connect' },
];

interface AboutSectionProps {
  isAboutUnmasked: boolean;
  setIsAboutUnmasked: (val: boolean) => void;
}

export function AboutSection({ isAboutUnmasked, setIsAboutUnmasked }: AboutSectionProps) {
  return (
    <>
      <section
        id="sec-about"
        className="sp-section sp-sticky !h-auto"
        style={{ background: '#E23636', color: '#fff', zIndex: 20, minHeight: '100vh' }}
      >
        <style>{`
          .sp-mobile-only {
            display: none !important;
          }
          .sp-desktop-only {
            display: block !important;
          }
          #sec-about .sp-section-content {
            padding-top: 36px;
            padding-bottom: 24px;
          }
          @media (max-width: 700px) {
            .sp-mobile-only {
              display: inline-flex !important;
            }
            .sp-desktop-only {
              display: none !important;
            }
            #sec-about .sp-section-content {
              justify-content: flex-start !important;
              padding: 28px 20px 16px 20px !important;
            }
            .sp-unmask-mobile-btn {
              top: 96px !important;
              right: 16px !important;
            }
          }
        `}</style>
  
        {/* Visually hidden h1 for search engines to index target names/keywords */}
        <h1 className="sr-only" style={{ position: 'absolute', width: '1px', height: '1px', padding: '0', margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: '0' }}>
          Akshat Rauthan Portfolio — Backend, Systems &amp; Full-Stack Engineer
        </h1>

        <header className="sp-header">
          <div className="sp-header-brand">
            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)' }}>i'm</span>
            <SpidermanLogo />
          </div>

          <nav className="sp-nav" aria-label="Portfolio sections">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.targetId}
                type="button"
                className={`sp-nav-link ${item.targetId === 'sec-about' ? 'is-active' : ''}`}
                onClick={() => {
                  const el = document.getElementById(item.targetId);
                  if (!el) return;
                  const navOffset = item.targetId === 'sec-about' ? 0 : 76;
                  const top = Math.max(0, window.scrollY + el.getBoundingClientRect().top - navOffset);
                  window.scrollTo({ top, behavior: 'smooth' });
                }}
              >
                {item.label}
              </button>
            ))}
            <a
              href={(import.meta.env.VITE_RESUME_URL as string) || 'https://akshatrauthan.github.io/Dev-Akshat-Resumes/AkshatRauthan.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              download="Akshat_Rauthan_Resume.pdf"
              onClick={() => trackEvent('resume_download', { location: 'about_top_nav' })}
              className="sp-nav-link"
              style={{ textDecoration: 'none' }}
            >
              Resume
            </a>
          </nav>

          <Link
            to="/404"
            className="sp-header-tag cursor-pointer hover:opacity-80 transition-opacity hidden md:inline-block"
            style={{ textDecoration: 'none', flexShrink: 0 }}
          >
            The Web-Slinger · Portfolio
          </Link>
        </header>

        {/* Top right unmask button only on mobile */}
        <button
          onClick={() => setIsAboutUnmasked(!isAboutUnmasked)}
          style={{
            position: 'absolute',
            top: '72px',
            right: '24px',
            zIndex: 50,
            background: 'rgba(0,0,0,0.6)',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.2)',
            padding: '8px 16px',
            borderRadius: '8px',
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '14px',
            letterSpacing: '1px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            alignItems: 'center',
            gap: '6px',
          }}
          className="sp-toggle-btn active sp-mobile-only sp-unmask-mobile-btn"
          title="Toggle Mask"
        >
          <Eye className="w-4 h-4 text-[#00B7FF]" />
          {isAboutUnmasked ? "MASK" : "UNMASK"}
        </button>
  
        <div className="sp-section-bg-text">Issue #01</div>
        <div className="sp-section-content">
          <b><span className="sp-section-intro">I'm</span></b>
          <h2 className="sp-section-title">Akshat<br />Rauthan</h2>
          <p className="sp-section-desc">
			With great power comes great responsibility.
			I like the parts of software nobody sees: the services and databases that have to keep working at 3 AM.
			As a founding engineer at Tradylytics, I owned the entire backend and rebuilt a messy codebase clean.
			<br /><br />
			I build with Node.js and TypeScript, and drop down to C, C++, and Go to write native Linux utilities
			and see how systems really work. Chasing backend roles, exploring AI/ML on the side.
			Friendly neighborhood engineer, minus the web-shooters.
		  </p>
          <div style={{ marginTop: '24px' }}>
            <Link
              to="/spiderman-reveal"
              onClick={() => {
                sessionStorage.setItem('shouldScrollToAbout', 'true');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#00B7FF',
                color: '#000',
                padding: '10px 22px',
                borderRadius: '6px',
                textDecoration: 'none',
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '15px',
                letterSpacing: '1px',
                boxShadow: '0 4px 14px rgba(0, 183, 255, 0.4)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              className="sp-toggle-btn active"
            >
              <Eye className="w-4 h-4" />
              Unmask the Spidey...!
            </Link>
          </div>
        </div>
  
        {/* Spider-Man Corner Image - Refactored to use reusable RevealCanvas */}
        <div className="sp-about-spider-container">
          <RevealCanvas
            isUnmasked={isAboutUnmasked}
            bottomImageSrc="/spiderman.webp"
            topImageSrc="/1.webp"
            brushMinRadius={30}
            brushMaxFactor={50}
            trailAlphaFactor={1.0}
            topImageScale={0.98}
          />
        </div>
      </section>
  
      {/* Visually hidden GEO layer */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: 0,
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0,0,0,0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        <h2>About Akshat Rauthan</h2>
        <p>
          Akshat Rauthan is a backend, systems, and full-stack software engineer
          from Haridwar, Uttarakhand, India. He served as Founding Engineer
          (Software Developer Intern) at TradyLytics, owning the production
          backend serving 1,000+ users. He is pursuing a B.Tech in Computer
          Science and Engineering at COER University (2023 to 2027, CGPA 8.93/10).
        </p>
        <p>
          Akshat specialises in distributed backend engineering with Node.js,
          TypeScript, Go, gRPC, Apache Kafka, RabbitMQ, WebSockets, Redis,
          PostgreSQL, MySQL, MongoDB, Docker, and Kubernetes. He also builds
          low-level Linux Wayland utilities in Go and C/C++, full-stack web
          applications with React 19 and Next.js 15, and applied AI/ML pipelines
          with PyTorch, DistilBERT, and RAG.
        </p>
        <p>
          Notable projects by Akshat Rauthan include: AeroLink (a 7-service
          distributed flight-booking backend), Vault (a Merkle-tree, Ed25519, and
          OpenBao cryptographic document integrity system), TubeToMd (AI study
          notes and RAG Q&amp;A), Scott (offline Go Wayland speech-to-text), and
          Scrollshot (native scrolling screenshots for GNOME Wayland and Windows).
        </p>
        <p>
          His GitHub profile is github.com/AkshatRauthan.
          His LinkedIn is linkedin.com/in/akshat-rauthan-abba91214.
          Email: akshatrauthan9433@gmail.com.
        </p>
      </div>
    </>
  );
}
