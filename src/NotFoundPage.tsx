import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const PANELS = [
  {
    image: '/errors/spidey-route-01.webp',
    dialogue: 'Cutie aap mere dil ka route dundhte hue galat jagah aa gayi ho ❤️',
    subtitle: '404 • Wrong Route',
  },
  {
    image: '/errors/spidey-route-02.webp',
    dialogue: 'app kaho toh mai apko apne dill de du, i mean apne dil ka sahi rasta bta du ❤️',
  },
  {
    image: '/errors/spidey-route-03.webp',
    dialogue: 'kya aap mere sath ghumte hue chlna pasand krogi 🕷️',
  },
  {
    image: '/errors/spidey-route-04.webp',
    dialogue: 'ye loo apke liye phool cutie 🌸',
    subtitle: 'pahoch gayi aap',
    hasHearts: true,
  },
  {
    image: '/errors/spidey-route-05.webp',
    dialogue: 'saath hi saath mera ye dill bhi lelo ❤️',
  },
];

// Reusable Spiderweb Component for corners
const CornerWeb = ({ style, className }: { style?: React.CSSProperties; className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    stroke="#bbd3fd"
    strokeWidth="0.8"
    className={className}
    style={{
      width: '120px',
      height: '120px',
      position: 'absolute',
      pointerEvents: 'none',
      zIndex: 5,
      ...style,
    }}
  >
    {/* spokes */}
    <line x1="0" y1="0" x2="100" y2="0" />
    <line x1="0" y1="0" x2="0" y2="100" />
    <line x1="0" y1="0" x2="70" y2="70" />
    <line x1="0" y1="0" x2="92" y2="38" />
    <line x1="0" y1="0" x2="38" y2="92" />
    {/* webs */}
    <path d="M 20,0 Q 20,20 0,20" />
    <path d="M 40,0 Q 40,40 0,40" />
    <path d="M 60,0 Q 60,60 0,60" />
    <path d="M 80,0 Q 80,80 0,80" />
    <path d="M 100,0 Q 100,100 0,100" />
  </svg>
);

export default function NotFoundPage() {
  const navigate = useNavigate();
  const [panelIndex, setPanelIndex] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [isManual, setIsManual] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-advance logic (5 seconds per panel, paused if user interacts manually)
  useEffect(() => {
    if (isManual) return;

    if (panelIndex < PANELS.length - 1) {
      const timer = setTimeout(() => {
        setPanelIndex((prev) => prev + 1);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [panelIndex, isManual]);

  // Handle keyboard navigation with ArrowLeft and ArrowRight keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setIsManual(true);
        setPanelIndex((prev) => (prev > 0 ? prev - 1 : prev));
      } else if (e.key === 'ArrowRight') {
        setIsManual(true);
        setPanelIndex((prev) => (prev < PANELS.length - 1 ? prev + 1 : prev));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle showing the button once the user reaches the last panel (auto or manual)
  useEffect(() => {
    if (panelIndex === PANELS.length - 1) {
      const buttonTimer = setTimeout(() => {
        setShowButton(true);
      }, 800);
      return () => clearTimeout(buttonTimer);
    }
  }, [panelIndex]);

  const handlePrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsManual(true);
    if (panelIndex > 0) {
      setPanelIndex((prev) => prev - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsManual(true);
    if (panelIndex < PANELS.length - 1) {
      setPanelIndex((prev) => prev + 1);
    }
  };

  // Smart Return Home / Back
  const handleGoHome = () => {
    const prevPath = sessionStorage.getItem('prevPath');
    if (prevPath === '/spiderman-reveal' || prevPath === '/spider-reveal') {
      navigate('/spiderman-reveal');
    } else {
      navigate('/');
    }
  };

  const activePanel = PANELS[panelIndex];

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0C0C0D',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      fontFamily: "'DM Sans', sans-serif",
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Subtle Halftone Overlay */}
      <div className="absolute inset-0 halftone opacity-5" />

      {/* Spiderwebs in 4 Corners */}
      <CornerWeb style={{ top: 0, left: 0, opacity: 0.12 }} />
      <CornerWeb style={{ top: 0, right: 0, transform: 'scaleX(-1)', opacity: 0.12 }} />
      <CornerWeb style={{ bottom: 0, left: 0, transform: 'scaleY(-1)', opacity: 0.12 }} />
      <CornerWeb style={{ bottom: 0, right: 0, transform: 'scale(-1)', opacity: 0.12 }} />

      <style>{`
        .comic-card-outer {
          max-width: 720px;
          width: 100%;
          background-color: #050505;
          padding: 6px;
          border-radius: 36px;
          box-shadow: 12px 12px 0px #161d16;
          z-index: 10;
          cursor: pointer;
        }
        .comic-card-inner {
          background-color: #f5f0e8;
          border: 6px solid #161d16;
          border-radius: 32px;
          padding: 32px 24px;
          color: #161d16;
          text-align: center;
          position: relative;
        }
        .comic-card-inner::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(#161d16 10%, transparent 11%);
          background-size: 10px 10px;
          opacity: 0.035;
          pointer-events: none;
          border-radius: 26px;
        }
        .issue-title {
          font-family: 'Bangers', 'Bebas Neue', sans-serif;
          font-size: clamp(36px, 6vw, 48px);
          color: #E23636;
          text-transform: uppercase;
          line-height: 1;
          margin-bottom: 4px;
          text-shadow: 2px 2px 0 #161d16;
        }
        .issue-subtitle {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(20px, 3.5vw, 24px);
          color: #161d16;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 24px;
          line-height: 1;
        }
        .speech-bubble {
          background: white;
          border: 4px solid #161d16;
          border-radius: 24px;
          padding: 14px 20px;
          position: relative;
          max-width: 90%;
          margin: 20px auto 10px;
          display: inline-block;
          box-shadow: 4px 4px 0px rgba(0,0,0,0.1);
        }
        /* Top tail pointing up to image */
        .speech-bubble::after {
          content: '';
          position: absolute;
          top: -15px;
          left: 50%;
          transform: translateX(-50%);
          border-width: 0 12px 15px;
          border-style: solid;
          border-color: transparent transparent white;
          display: block;
          width: 0;
          z-index: 2;
        }
        .speech-bubble::before {
          content: '';
          position: absolute;
          top: -20px;
          left: 50%;
          transform: translateX(-50%);
          border-width: 0 14px 20px;
          border-style: solid;
          border-color: transparent transparent #161d16;
          display: block;
          width: 0;
          z-index: 1;
        }
        .speech-bubble-text {
          font-family: 'Hey Comic', 'Bangers', cursive;
          font-size: clamp(16px, 2.5vw, 20px);
          line-height: 1.4;
          color: #161d16;
        }
        .btn-take-home {
          background-color: #E23636;
          color: white;
          font-family: 'Bangers', 'Bebas Neue', cursive;
          font-size: 24px;
          letter-spacing: 1px;
          border: 4px solid #161d16;
          padding: 12px 36px;
          text-transform: uppercase;
          cursor: pointer;
          transition: transform 0.15s ease, background-color 0.2s ease, box-shadow 0.15s ease;
          box-shadow: 6px 6px 0px #161d16;
          border-radius: 12px;
          margin-top: 16px;
        }
        .btn-take-home:hover {
          background-color: #00B7FF;
          transform: translate(-2px, -2px);
          box-shadow: 8px 8px 0px #161d16;
        }
        .btn-take-home:active {
          transform: translate(2px, 2px);
          box-shadow: 4px 4px 0px #161d16;
        }
        .btn-comic-nav {
          background-color: transparent;
          color: #161d16;
          font-family: 'Bangers', 'Bebas Neue', cursive;
          font-size: 16px;
          letter-spacing: 0.5px;
          border: 3px solid #161d16;
          padding: 6px 14px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.15s ease;
          box-shadow: 3px 3px 0px #161d16;
          border-radius: 8px;
          user-select: none;
        }
        .btn-comic-nav:hover:not(:disabled) {
          background-color: #00B7FF;
          color: white;
          transform: translate(-1px, -1px);
          box-shadow: 4px 4px 0px #161d16;
        }
        .btn-comic-nav:active:not(:disabled) {
          transform: translate(1px, 1px);
          box-shadow: 1px 1px 0px #161d16;
        }
        .btn-comic-nav:disabled {
          opacity: 0.3;
          cursor: not-allowed;
          box-shadow: none;
          transform: none;
        }
        .floating-heart {
          position: absolute;
          font-size: 24px;
          pointer-events: none;
        }
      `}</style>

      {/* Main Comic Card */}
      <div
        className="comic-card-outer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
      >
        <div className="comic-card-inner">

          {/* Header */}
          <div className="issue-title">ISSUE #5201314</div>
          <div className="issue-subtitle">Wrong Route... Right Heart ❤️</div>

          {/* Comic Panel Sequence */}
          <div style={{ minHeight: '340px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={panelIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
              >
                {/* Floating Heart Animations for Panel 4 */}
                {activePanel.hasHearts && (
                  <>
                    <motion.div
                      className="floating-heart"
                      style={{ color: '#FFE600', left: '15%', top: '10%' }}
                      animate={{ y: [0, -60], x: [0, -15, 10], opacity: [0, 1, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                    >
                      ❤️
                    </motion.div>
                    <motion.div
                      className="floating-heart"
                      style={{ color: '#E23636', right: '15%', top: '20%' }}
                      animate={{ y: [0, -50], x: [0, 10, -5], opacity: [0, 1, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: 0.3, ease: 'easeOut' }}
                    >
                      ❤️
                    </motion.div>
                    <motion.div
                      className="floating-heart"
                      style={{ color: '#FFE600', right: '25%', top: '5%' }}
                      animate={{ y: [0, -70], x: [0, -5, 15], opacity: [0, 1, 0] }}
                      transition={{ duration: 2.0, repeat: Infinity, delay: 0.6, ease: 'easeOut' }}
                    >
                      ❤️
                    </motion.div>
                    <motion.div
                      className="floating-heart"
                      style={{ color: '#E23636', left: '25%', top: '25%' }}
                      animate={{ y: [0, -45], x: [0, 8, -8], opacity: [0, 1, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, delay: 0.9, ease: 'easeOut' }}
                    >
                      ❤️
                    </motion.div>
                  </>
                )}

                {/* Spidey Image with Infinite Float */}
                <div style={{ height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <motion.img
                    src={activePanel.image}
                    alt="Cute Spider-Man Comic Panel"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                    style={{
                      maxHeight: '100%',
                      width: 'auto',
                      objectFit: 'contain',
                    }}
                    className="w-[170px] md:w-[250px]"
                  />
                </div>

                {/* Speech Bubble */}
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.3, type: 'spring', stiffness: 120 }}
                  className="speech-bubble"
                >
                  <div className="speech-bubble-text">
                    {activePanel.dialogue}
                  </div>
                </motion.div>

                {/* Optional Tiny Subtitle */}
                {activePanel.subtitle && (
                  <div style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#888',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    marginTop: '2px'
                  }}>
                    {activePanel.subtitle}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Navigation Controls (fades in on hover/interaction) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              pointerEvents: isHovered ? 'auto' : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px',
              marginTop: '16px'
            }}
          >
            <button
              onClick={handlePrevious}
              disabled={panelIndex === 0}
              className="btn-comic-nav"
            >
              ◀ Previous
            </button>
            <div style={{ display: 'flex', gap: '8px' }}>
              {PANELS.map((_, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '20px',
                    color: idx === panelIndex ? '#E23636' : '#161d16',
                    opacity: idx === panelIndex ? 1 : 0.3,
                    transition: 'all 0.2s ease',
                    lineHeight: 1
                  }}
                >
                  ●
                </span>
              ))}
            </div>
            <button
              onClick={handleNext}
              disabled={panelIndex === PANELS.length - 1}
              className="btn-comic-nav"
            >
              Next ▶
            </button>
          </motion.div>

          {/* CTA Smart Home/Return Button */}
          <div style={{ height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '16px' }}>
            <AnimatePresence>
              {showButton && (
                <motion.button
                  onClick={handleGoHome}
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="btn-take-home"
                >
                  Take Me Home ❤️
                </motion.button>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
