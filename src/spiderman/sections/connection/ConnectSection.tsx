import { useEffect, useState } from 'react';
import { HangingSpiderman } from './HangingSpiderman';
import { ContactFormPanel } from './ContactFormPanel';
import { track } from '@vercel/analytics';

// ─── Web Strands SVG Background ──────────────────────────────────────────────
function WebStrandsBg() {
  return (
    <svg
      aria-hidden="true"
      style={{
        position: 'absolute', top: 0, right: 0,
        width: '420px', height: '420px',
        pointerEvents: 'none', zIndex: 2, opacity: 0.18,
      }}
      viewBox="0 0 420 420"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="#fff" strokeWidth="1.2" fill="none">
        {/* Radial strands from anchor point (top-right) */}
        <line x1="210" y1="0" x2="0" y2="420" />
        <line x1="210" y1="0" x2="60" y2="420" />
        <line x1="210" y1="0" x2="130" y2="420" />
        <line x1="210" y1="0" x2="210" y2="420" />
        <line x1="210" y1="0" x2="290" y2="420" />
        <line x1="210" y1="0" x2="360" y2="420" />
        <line x1="210" y1="0" x2="420" y2="340" />
        <line x1="210" y1="0" x2="420" y2="200" />
        <line x1="210" y1="0" x2="420" y2="70" />
        <line x1="210" y1="0" x2="420" y2="0" />
        {/* Concentric arc rings */}
        <ellipse cx="210" cy="0" rx="90" ry="90" />
        <ellipse cx="210" cy="0" rx="180" ry="180" />
        <ellipse cx="210" cy="0" rx="270" ry="270" />
        <ellipse cx="210" cy="0" rx="360" ry="360" />
      </g>
    </svg>
  );
}

// ─── Speech Bubble near Spidey ───────────────────────────────────────────────
function SpeechBubble({ isMobile }: { isMobile: boolean }) {
  if (isMobile) return null;
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: '28px',
        right: '230px',
        background: '#fff',
        border: '3px solid #111',
        borderRadius: '12px',
        padding: '10px 16px',
        fontFamily: "'Bangers', cursive",
        fontSize: '18px',
        color: '#111',
        letterSpacing: '0.5px',
        boxShadow: '3px 3px 0 #111',
        zIndex: 50,
        whiteSpace: 'nowrap',
        lineHeight: 1.2,
      }}
    >
      Need a dev? Swing my way! 🕸
      {/* Tail */}
      <span
        style={{
          position: 'absolute',
          right: '-17px', top: '12px',
          width: 0, height: 0,
          borderTop: '8px solid transparent',
          borderBottom: '8px solid transparent',
          borderLeft: '17px solid #111',
        }}
      />
      <span
        style={{
          position: 'absolute',
          right: '-11px', top: '14px',
          width: 0, height: 0,
          borderTop: '6px solid transparent',
          borderBottom: '6px solid transparent',
          borderLeft: '11px solid #fff',
          zIndex: 1,
        }}
      />
    </div>
  );
}

// ─── Social link comic card ───────────────────────────────────────────────────
interface ComicCardProps {
  href: string;
  label: string;
  value: string;
  bgColor: string;
}

function ComicCard({ href, label, value, bgColor }: ComicCardProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('outbound_social_click', { platform: label, username: value })}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        background: '#fff',
        border: '3px solid #111',
        borderRadius: '4px',
        padding: '14px 20px',
        minWidth: '220px',
        boxShadow: hovered ? '6px 6px 0 #111' : '4px 4px 0 #111',
        textDecoration: 'none',
        transform: hovered ? 'translate(-2px, -2px)' : 'translate(0, 0)',
        transition: 'transform 0.12s ease, box-shadow 0.12s ease',
        cursor: 'pointer',
        flex: '1 1 auto',
        maxWidth: '280px',
      }}
    >
      <div
        style={{
          width: '42px', height: '42px', borderRadius: '50%',
          background: bgColor, border: '2.5px solid #111',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <span style={{ color: '#fff', fontSize: '18px', fontWeight: 900, lineHeight: 1 }}>
          {label === 'GitHub' ? 'GH' : 'in'}
        </span>
      </div>
      <div>
        <div style={{ fontSize: '11px', fontWeight: 700, color: '#777', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {label}
        </div>
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#111', marginTop: '2px', whiteSpace: 'nowrap' }}>
          {value}
        </div>
      </div>
    </a>
  );
}

// ─── Dynamic Resume Card ──────────────────────────────────────────────────────
interface ResumeCardProps {
  resumeMeta: { version: string; updated: string; size: string };
  url: string;
}

function ResumeCard({ resumeMeta, url }: ResumeCardProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        background: '#fff',
        border: '3px solid #111',
        borderRadius: '4px',
        padding: '14px 20px',
        minWidth: '220px',
        boxShadow: hovered ? '6px 6px 0 #111' : '4px 4px 0 #111',
        transform: hovered ? 'translate(-2px, -2px)' : 'translate(0, 0)',
        transition: 'transform 0.12s ease, box-shadow 0.12s ease',
        flex: '1 1 auto',
        maxWidth: '280px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div
          style={{
            width: '42px', height: '42px', borderRadius: '50%',
            background: '#E23636', border: '2.5px solid #111',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <span style={{ color: '#fff', fontSize: '16px', fontWeight: 900, lineHeight: 1 }}>CV</span>
        </div>
        <div>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#777', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Resume v{resumeMeta.version}
          </div>
          <div style={{ fontSize: '10px', fontWeight: 700, color: '#111', marginTop: '2.5px' }}>
            {resumeMeta.size} · Updated: {resumeMeta.updated}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('resume_preview', { location: 'connect_footer' })}
          style={{
            flex: 1,
            textAlign: 'center',
            background: '#FFE600',
            color: '#111',
            border: '2px solid #111',
            borderRadius: '3px',
            padding: '6px',
            fontSize: '11px',
            fontFamily: "'Bangers', cursive",
            letterSpacing: '1px',
            textDecoration: 'none',
            boxShadow: '2px 2px 0 #111',
            cursor: 'pointer',
          }}
        >
          PREVIEW
        </a>
        <a
          href={url}
          download={`Akshat_Rauthan_Resume_v${resumeMeta.version}.pdf`}
          onClick={() => track('resume_download', { location: 'connect_footer', version: resumeMeta.version })}
          style={{
            flex: 1,
            textAlign: 'center',
            background: '#00B7FF',
            color: '#fff',
            border: '2px solid #111',
            borderRadius: '3px',
            padding: '6px',
            fontSize: '11px',
            fontFamily: "'Bangers', cursive",
            letterSpacing: '1px',
            textDecoration: 'none',
            boxShadow: '2px 2px 0 #111',
            cursor: 'pointer',
          }}
        >
          DOWNLOAD
        </a>
      </div>
    </div>
  );
}

// ─── Red footer strip ─────────────────────────────────────────────────────────
function ComicFooterStrip() {
  return (
    <div
      style={{
        background: '#e23636',
        borderTop: '3px solid #111',
        padding: '12px 48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '8px',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <span
        style={{
          fontFamily: "'Bangers', cursive",
          fontSize: '18px',
          color: '#fff',
          letterSpacing: '1px',
          textShadow: '1px 1px 0 rgba(0,0,0,0.3)',
        }}
      >
        — End of Issue #06 —
      </span>
      <span
        style={{
          fontFamily: "'Bangers', cursive",
          fontSize: '18px',
          color: '#fff',
          letterSpacing: '1px',
          textShadow: '1px 1px 0 rgba(0,0,0,0.3)',
        }}
      >
        Friendly Neighborhood Software Engineer
      </span>
      <span style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.82)', letterSpacing: '0.4px' }}>
        © 2026 Akshat Rauthan · With great code comes great responsibility.
      </span>
    </div>
  );
}

// ─── Main ConnectSection ──────────────────────────────────────────────────────
export function ConnectSection() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 700 : false
  );

  const [resumeMeta, setResumeMeta] = useState({ version: '3.0', updated: '2026-12-11', size: '304 KB' });
  const resumeUrl = (import.meta.env.VITE_RESUME_URL as string) || 'https://akshatrauthan.github.io/Dev-Akshat-Resumes/AkshatRauthan.pdf';

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 700);
    window.addEventListener('resize', handleResize);

    // Fetch dynamic resume metadata
    fetch('/resume/resume.json')
      .then((res) => {
        if (!res.ok) throw new Error('Resume JSON not found');
        return res.json();
      })
      .then((data) => setResumeMeta(data))
      .catch((err) => console.warn('Using local resume.json fallback meta:', err));

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      id="sec-connect"
      className="sp-section sp-sticky !h-auto"
      style={{ background: '#1F8A4C', color: '#fff', zIndex: 60, display: 'flex', flexDirection: 'column', minHeight: '82vh', border: '5px solid #FFE600', boxSizing: 'border-box' }}
    >
      {/* Halftone dot texture overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.13) 1.5px, transparent 1.5px)',
          backgroundSize: '22px 22px',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Web strands background */}
      <WebStrandsBg />

      {/* Large watermark */}
      <div className="sp-section-bg-text">Issue #06</div>

      {/* Speech bubble */}
      <SpeechBubble isMobile={isMobile} />

      {/* Main content area */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          flex: 1,
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? 'flex-start' : 'center',
          justifyContent: isMobile ? 'flex-start' : 'space-between',
          padding: isMobile ? '40px 24px 32px' : '40px 48px 40px',
          gap: '32px',
        }}
      >
        {/* Left column — title + links */}
        <div style={{ flex: isMobile ? '1 1 auto' : '1 1 0%', minWidth: 0, maxWidth: isMobile ? 'none' : '380px' }}>
          {/* Issue badge */}
          <div
            style={{
              display: 'inline-block',
              background: '#e23636',
              color: '#fff',
              fontFamily: "'Bangers', cursive",
              fontSize: '13px',
              letterSpacing: '1px',
              padding: '3px 12px',
              border: '2px solid #111',
              borderRadius: '3px',
              marginBottom: '12px',
              boxShadow: '2px 2px 0 #111',
            }}
          >
            Issue #06 — Contact
          </div>

          <h2 className="sp-section-title">Get In<br />Touch</h2>

          <p className="sp-section-desc" style={{ maxWidth: '320px' }}>
            Let's build something amazing together. Reach out via{' '}
            <a href="https://github.com/AkshatRauthan" className="sp-link" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>{' '}
            or swing by my socials.
          </p>

          {/* Comic-panel cards (GitHub, LinkedIn, and dynamic Resume Card) */}
          <div
            style={{
              marginTop: '24px',
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              gap: '14px',
              flexWrap: 'wrap',
            }}
          >
            <ComicCard
              href="https://github.com/AkshatRauthan"
              label="GitHub"
              value="AkshatRauthan"
              bgColor="#111"
            />
            <ComicCard
              href="https://www.linkedin.com/in/akshat-rauthan-abba91214"
              label="LinkedIn"
              value="akshat-rauthan"
              bgColor="#0077b5"
            />
            <ResumeCard
              resumeMeta={resumeMeta}
              url={resumeUrl}
            />
          </div>
        </div>

        {/* Middle column — contact form (centered) */}
        <div style={{ flex: isMobile ? '1 1 auto' : '1 1 0%', display: 'flex', justifyContent: 'center', width: '100%' }}>
          <ContactFormPanel isMobile={isMobile} />
        </div>

        {/* Right column — empty spacer for Spider-Man on desktop */}
        {!isMobile && (
          <div style={{ flex: '1 1 0%', minWidth: '240px' }} />
        )}
      </div>

      {/* Hanging Spidey — refactored to use verlet physics custom hooks */}
      <HangingSpiderman />

      {/* Red comic footer strip */}
      <ComicFooterStrip />
    </section>
  );
}
export default ConnectSection;