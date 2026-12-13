import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { observeSectionViews, trackEvent } from './lib/analytics';
import { ProjectsSection, type ProjectCategory } from './spiderman/sections/projects/ProjectsSection';
import { AboutSection, NAV_ITEMS } from './spiderman/sections/about/AboutSection';
import { SpidermanLogo } from './spiderman/components/SpidermanLogo';
import { SkillsSection } from './spiderman/sections/skills/SkillsSection';
import { ExperienceSection } from './spiderman/sections/experience/ExperienceSection';
import { WorkExperienceSection } from './spiderman/sections/experience/WorkExperienceSection';
import { ConnectSection } from './spiderman/sections/connection/ConnectSection';
import { SpidermanLoadingScreen } from './spiderman/components/SpidermanLoadingScreen';
import { useStickyBottomOffset } from './spiderman/hooks/useStickyBottomOffset';

let hasLoadedSpidermanPageOnce = false;

export default function SpidermanPage() {
  const [activeTab, setActiveTab] = useState<ProjectCategory>('fullstack');
  const [isAboutUnmasked, setIsAboutUnmasked] = useState(false);
  const [isLoading, setIsLoading] = useState(() => !hasLoadedSpidermanPageOnce);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('sec-about');
  const projectsSectionRef = useRef<HTMLElement>(null);
  const projectsStickyTop = useStickyBottomOffset(projectsSectionRef);

  useEffect(() => {
    return observeSectionViews([
      'sec-about',
      'sec-experience',
      'sec-work-experience',
      'sec-projects',
      'sec-skills',
      'sec-connect',
    ]);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > window.innerHeight * 0.7);
      setShowStickyNav(window.scrollY >= window.innerHeight * 0.85);

      let current = 'sec-about';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.targetId);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = item.targetId;
        }
      }
      setActiveSection(current);

      // Keep sticky slide-over animation, but skip GPU painting for sections 100% covered by a later section
      const sections = document.querySelectorAll<HTMLElement>('.sp-section');
      sections.forEach((sec, idx) => {
        const next = sections[idx + 1];
        if (next && next.getBoundingClientRect().top <= 0) {
          if (sec.style.visibility !== 'hidden') sec.style.visibility = 'hidden';
        } else {
          if (sec.style.visibility !== '') sec.style.visibility = '';
        }
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      hasLoadedSpidermanPageOnce = true;
      const shouldScroll = sessionStorage.getItem('shouldScrollToAbout');
      if (shouldScroll === 'true') {
        sessionStorage.removeItem('shouldScrollToAbout');
        setTimeout(() => {
          document.getElementById('sec-about')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    }
  }, [isLoading]);

  /* ── Inject Spiderman scrollbar styles ── */
  useEffect(() => {
    sessionStorage.setItem('prevPath', '/');
    const style = document.createElement('style');
    style.id = 'sp-scrollbar';
    style.textContent = `
      .theme-spiderman::-webkit-scrollbar { width: 6px; height: 6px; }
      .theme-spiderman::-webkit-scrollbar-track { background: #0C0C0D; }
      .theme-spiderman::-webkit-scrollbar-thumb { background: #E23636; border-radius: 3px; }
      .theme-spiderman::-webkit-scrollbar-thumb:hover { background: #c01020; }
      .theme-spiderman { scrollbar-width: thin; scrollbar-color: #E23636 #0C0C0D; }
    `;
    document.head.appendChild(style);
    document.documentElement.classList.add('theme-spiderman');
    return () => {
      document.documentElement.classList.remove('theme-spiderman');
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: '#F5F5F7', background: '#0C0C0D', minHeight: '100vh', position: 'relative' }}>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <SpidermanLoadingScreen onComplete={() => {
            hasLoadedSpidermanPageOnce = true;
            setIsLoading(false);
          }} />
        ) : null}
      </AnimatePresence>

      {/* ── Google Fonts ── */}
      <link
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      {/* ── Inline Styles (scoped via CSS) ── */}
      <style>{`
        .sp-section {
          width: 100%;
          /* allow sections with lots of content to grow while remaining at least full viewport height */
          min-height: 100vh;
          height: auto;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .sp-sticky { position: sticky; top: 0; will-change: transform; }

        /* ── Header ── */
        .sp-header {
          min-height: 64px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px 24px;
          padding: 14px 24px 10px;
          background: #0C0C0D;
          position: relative;
          z-index: 25;
        }
        .sp-header-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }
        .sp-nav {
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        .sp-nav-link {
          background: none;
          border: none;
          padding: 4px 0;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 16px;
          letter-spacing: 1.5px;
          color: rgba(255, 255, 255, 0.78);
          cursor: pointer;
          transition: color 0.2s ease, transform 0.2s ease;
          text-transform: uppercase;
        }
        .sp-nav-link:hover {
          color: #FFE600;
          transform: translateY(-1px);
        }
        .sp-nav-link.is-active {
          color: #FFE600;
          border-bottom: 2px solid #E23636;
        }
        @media (max-width: 768px) {
          .sp-header {
            flex-direction: column;
            align-items: flex-start;
            padding: 8px 14px 6px;
            gap: 4px;
            min-height: 50px;
          }
          .sp-logo-container {
            font-size: 22px;
            padding: 0 4px;
          }
          .sp-nav {
            width: 100%;
            justify-content: space-between;
            flex-wrap: nowrap;
            overflow-x: auto;
            scrollbar-width: none;
            gap: 10px;
            padding-bottom: 2px;
          }
          .sp-nav::-webkit-scrollbar {
            display: none;
          }
          .sp-nav-link {
            font-size: 12px;
            letter-spacing: 0.6px;
            white-space: nowrap;
            flex-shrink: 0;
          }
          .sp-section-title {
            font-size: clamp(44px, 12vw, 72px) !important;
          }
        }
        @media (max-width: 480px) {
          .sp-header {
            padding: 8px 10px 6px;
          }
          .sp-nav {
            gap: 8px;
          }
          .sp-nav-link {
            font-size: 11px;
            letter-spacing: 0.4px;
          }
        }
        .sp-logo-container {
          display: inline-flex;
          align-items: flex-end;
          justify-content: center;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 32px;
          font-weight: 900;
          letter-spacing: 1px;
          line-height: 1;
          transform: skewX(-6deg);
          padding: 0 10px;
          margin-bottom: 2px;
          user-select: none;
        }
        .sp-logo-char {
          color: #FFFFFF;
          text-shadow:
            -0.5px -0.5px 0 #000,  
             0.5px -0.5px 0 #000,
            -0.5px  0.5px 0 #000,
             0.5px  0.5px 0 #000,
             0px 1px 0px #5a0909,
             0px 2px 0px #5a0909,
             0px 3px 0px #420606,
             0px 4px 0px #2a0404,
             0px 5px 0px #150202,
             0px 6px 1px rgba(0,0,0,0.6),
             0px 7px 8px rgba(0,0,0,0.8);
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .sp-logo-char:hover {
          color: #FFE600;
          text-shadow:
            -0.5px -0.5px 0 #000,  
             0.5px -0.5px 0 #000,
            -0.5px  0.5px 0 #000,
             0.5px  0.5px 0 #000,
             0px 1px 0px #E23636,
             0px 2px 0px #E23636,
             0px 3px 0px #b7102a,
             0px 4px 0px #7a0b1c,
             0px 5px 0px #3d050e,
             0px 0px 12px rgba(255, 230, 0, 0.6);
          transform: scale(1.15) translateY(-8px) !important;
          z-index: 10;
        }
        .sp-logo-dot {
          color: #E23636;
          text-shadow:
            -0.5px -0.5px 0 #000,  
             0.5px -0.5px 0 #000,
            -0.5px  0.5px 0 #000,
             0.5px  0.5px 0 #000,
             0px 1px 0px #2a0404,
             0px 2px 0px #150202,
             0px 3px 5px rgba(0,0,0,0.8);
          padding: 0 2px;
          font-size: 36px;
          line-height: 0.8;
          transition: all 0.3s ease;
        }
        .sp-logo-dot:hover {
          color: #00B7FF;
          text-shadow:
            -0.5px -0.5px 0 #000,  
             0.5px -0.5px 0 #000,
            -0.5px  0.5px 0 #000,
             0.5px  0.5px 0 #000,
             0px 0px 12px rgba(0, 183, 255, 0.8);
          transform: scale(1.3) translateY(-4px) !important;
        }
        .sp-header-tag {
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
        }

        /* ── Grid ── */
        .sp-grid {
          position: relative;
          flex: 1;
          margin: 0 5px 5px;
          display: flex;
          gap: 5px;
        }
        .sp-col {
          display: flex;
          flex-direction: column;
          gap: 5px;
          flex: 1;
          min-width: 0;
        }

        /* ── Cards ── */
        .sp-card {
          border-radius: 5px;
          overflow: hidden;
          position: relative;
          cursor: pointer;
          transition: transform 0.28s cubic-bezier(0.23,1,0.32,1), filter 0.28s ease;
        }
        .sp-card:hover { transform: scale(1.006); filter: brightness(1.14) saturate(1.1); z-index: 5; }
        .sp-card::before {
          content: '';
          position: absolute;
          inset: 0;
          opacity: 0.1;
          background: #fff;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .sp-card:hover::before { opacity: 0.2; }

        .sp-card.c1 { background: #E23636; }
        .sp-card.c2 { background: #00B7FF; }
        .sp-card.c3 { background: #8E2DE2; }
        .sp-card.c4 { background: #050505; }
        .sp-card.c5 { background: #1F8A4C; }

        .sp-card.c1 .sp-card-tag { color: #fff; border-color: rgba(255,255,255,0.4); background: rgba(0,0,0,0.22); }
        .sp-card.c2 .sp-card-tag { color: #fff; border-color: rgba(255,255,255,0.4); background: rgba(0,0,0,0.22); }
        .sp-card.c3 .sp-card-tag { color: #1B1035; border-color: rgba(255,255,255,0.45); background: rgba(245,197,66,0.92); }
        .sp-card.c4 .sp-card-sub { color: rgba(255,255,255,0.56); }
        .sp-card.c4 .sp-card-tag { color: #fff; border-color: rgba(255,255,255,0.28); background: rgba(255,255,255,0.08); }
        .sp-card.c5 .sp-card-tag { color: #fff; border-color: rgba(255,255,255,0.4); background: rgba(0,0,0,0.22); }

        .sp-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 52%);
          pointer-events: none;
        }
        .sp-card-body {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 14px;
          z-index: 2;
        }
        .sp-card-tag {
          display: inline-block;
          font-size: 8.5px;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.3);
          background: rgba(255,255,255,0.1);
          padding: 2px 7px;
          border-radius: 4px;
          margin-bottom: 7px;
          backdrop-filter: blur(4px);
        }
        .sp-card-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(15px, 1.5vw, 26px);
          line-height: 1.05;
          letter-spacing: 1px;
          text-shadow: 0 3px 14px rgba(0,0,0,0.35);
        }
        .sp-card-sub {
          font-size: 10px;
          font-weight: 300;
          color: rgba(255,255,255,0.52);
          margin-top: 3px;
          letter-spacing: 0.2px;
          line-height: 1.4;
        }

        .sp-card-img-bg {
          position: absolute;
          object-fit: contain;
          opacity: 0.45;
          pointer-events: none;
          z-index: 1;
          filter: grayscale(1) brightness(1.2);
          transition: transform 0.4s ease, opacity 0.4s ease;
        }
        .sp-card:hover .sp-card-img-bg {
          transform: rotate(0deg) scale(1.05);
          opacity: 0.15;
          filter: grayscale(0) brightness(1);
        }

        .sp-card-hover-content {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          text-align: center;
          font-family: 'Hey Comic', cursive;
          font-size: clamp(14px, 1.4vw, 25px);
          line-height: 1.4;
          font-weight: 100;
          opacity: 0;
          transform: translateY(20px) scale(0.95);
          transition: all 0.4s cubic-bezier(0.23,1,0.32,1);
          z-index: 5;
          pointer-events: none;
          color: #fff;
          text-shadow: none;
        }
        .sp-card:hover .sp-card-hover-content {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        .sp-card:hover .sp-card-body {
          opacity: 0;
          transform: translateY(-10px);
        }
        .sp-card-body {
          transition: all 0.3s ease;
        }

        .sp-section-intro {
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          color: rgba(255,255,255,0.7);
          text-transform: lowercase;
          margin-bottom: 2px;
          margin-left: 4px;
          font-weight: 400;
        }
        .sp-section-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-left: 10%;
          padding-right: 10%;
          z-index: 10;
        }
        .sp-section-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(60px, 12vw, 180px);
          line-height: 0.9;
          letter-spacing: -2px;
          margin-bottom: 20px;
          text-transform: uppercase;
          text-shadow: 0 8px 28px rgba(0,0,0,0.35);
        }
        .sp-section-desc {
          font-size: 16px;
          max-width: 500px;
          line-height: 1.6;
          opacity: 0.82;
        }
        .sp-section-bg-text {
          position: absolute;
          right: -2%;
          top: 50%;
          transform: translateY(-50%);
          font-family: 'Bebas Neue', sans-serif;
          font-size: 20vw;
          color: rgba(255,255,255,0.05);
          white-space: nowrap;
          pointer-events: none;
          z-index: 0;
        }

        /* ── About Spider-Man Image ── */
        .sp-about-spider-container {
          position: absolute;
          bottom: -20px;
          right: -10px;
          width: clamp(380px, 48vw, 750px);
          height: auto;
          z-index: 15;
          pointer-events: auto;
          transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          filter: drop-shadow(0 15px 30px rgba(0,0,0,0.4));
          animation: sp-float 6s ease-in-out infinite;
        }
        @media (max-width: 1023px) {
          #sec-about.sp-sticky {
            position: relative;
            top: auto;
          }
          .sp-about-spider-container {
            position: relative;
            bottom: auto;
            right: auto;
            width: min(360px, 85vw);
            margin: 16px auto -16px;
            align-self: center;
          }
          #sec-about .sp-section-content {
            padding-left: 6%;
            padding-right: 6%;
          }
        }
        @keyframes sp-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        /* ── Skills Section Refinement ── */
        .sp-skill-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 40px;
          max-width: 1000px;
          margin-top: 20px;
        }
        .sp-skill-group {
          margin-bottom: 20px;
        }
        .sp-skill-header {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 18px;
          letter-spacing: 3px;
          color: rgba(255,255,255,0.4);
          text-transform: uppercase;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .sp-skill-header::before {
          content: '0' + counter(skill-counter);
          counter-increment: skill-counter;
          font-size: 10px;
          color: #E23636;
          border: 1px solid rgba(226,54,54,0.3);
          padding: 2px 4px;
          border-radius: 2px;
        }
        .sp-skill-container {
          counter-reset: skill-counter;
        }
        .sp-skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .sp-skill-tag {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 10px 18px;
          border-radius: 4px;
          font-size: 15px;
          font-weight: 500;
          color: #fff;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .sp-skill-tag:hover {
          background: rgba(255,255,255,0.12);
          border-color: rgba(255,255,255,0.3);
          transform: translateY(-2px);
        }
        .sp-skill-tag.filled {
          background: rgba(31,138,76,0.1);
          border-color: rgba(31,138,76,0.3);
        }
        .sp-skill-tag::before {
          content: '';
          width: 4px;
          height: 4px;
          background: #E23636;
          border-radius: 50%;
          box-shadow: 0 0 10px #E23636;
        }

        /* ── Journey Section Refinement ── */
        .sp-journey-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          height: 100%;
          align-items: start;
        }
        .sp-journey-narrative {
          max-width: 500px;
        }
        .sp-journey-text {
          font-size: 16px;
          line-height: 1.8;
          color: rgba(255,255,255,0.75);
          margin-bottom: 24px;
        }
        .sp-journey-text strong {
          color: #E23636;
          font-weight: 500;
        }
      `}</style>

      {/* ═══ SECTIONS ═══ */}
      <AboutSection isAboutUnmasked={isAboutUnmasked} setIsAboutUnmasked={setIsAboutUnmasked} />

      <ExperienceSection />

      <WorkExperienceSection />

      <section
        ref={projectsSectionRef}
        id="sec-projects"
        className="sp-section sp-sticky"
        style={{
          background: '#00B7FF',
          color: '#fff',
          zIndex: 50,
          flexDirection: 'column',
          justifyContent: 'stretch',
          minHeight: '110vh',
          top: projectsStickyTop,
        }}
      >
        <ProjectsSection activeTab={activeTab} onTabChange={setActiveTab} />
      </section>

      <SkillsSection />

      <ConnectSection />

      {/* Sticky Top Navbar across all sections */}
      <AnimatePresence>
        {showStickyNav && (
          <motion.header
            initial={{ y: -64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -64, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="sp-header"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 80,
              background: 'rgba(12, 12, 13, 0.9)',
              backdropFilter: 'blur(12px)',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.45)',
            }}
          >
            <div className="sp-header-brand">
              <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)' }}>i&apos;m</span>
              <SpidermanLogo />
            </div>

            <nav className="sp-nav" aria-label="Sticky portfolio navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.targetId}
                  type="button"
                  className={`sp-nav-link ${activeSection === item.targetId ? 'is-active' : ''}`}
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
                onClick={() => trackEvent('resume_download', { location: 'sticky_top_nav' })}
                className="sp-nav-link"
                style={{ textDecoration: 'none' }}
              >
                Resume
              </a>
            </nav>

            <span className="sp-header-tag hidden md:inline-block" style={{ flexShrink: 0 }}>
              The Web-Slinger · Portfolio
            </span>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 30 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              trackEvent('back_to_top_click');
            }}
            aria-label="Scroll back to top"
            className="fixed bottom-6 right-6 z-[999] flex items-center justify-center cursor-pointer"
            style={{
              width: '50px',
              height: '50px',
              background: '#E23636',
              color: '#fff',
              border: '3.5px solid #111',
              borderRadius: '50%',
              boxShadow: '4px 4px 0 #111',
              outline: 'none',
            }}
            whileHover={{ scale: 1.1, translateY: -2 }}
            whileTap={{ scale: 0.95, translateY: 1 }}
          >
            {/* Thematic Web-Shooter Arrow */}
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.3))' }}
            >
              <line x1="12" y1="20" x2="12" y2="4"></line>
              <polyline points="5 11 12 4 19 11"></polyline>
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
