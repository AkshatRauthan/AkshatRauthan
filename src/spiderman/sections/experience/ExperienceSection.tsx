import { useRef } from 'react';
import { OriginStoryCard } from '../../components/OriginStoryCard';
import { useStickyBottomOffset } from '../../hooks/useStickyBottomOffset';

const COMIC_EXPERIENCES = [
  {
    id: '01',
    issue: 'Issue #1: The DSA Journey',
    role: 'C++ & Problem Solving',
    company: 'DECODE DSA 2.0 · COER',
    period: 'AUG 2023 – MAY 2024',
    description: 'Built my engineering foundation in C++—grinding pointers, 1D/2D vectors, strings, sorting algorithms, binary search, and algorithmic complexity from the ground up.',
    impact: '22+ MODULES · C++ & DSA',
    color: '#ffdf9b'
  },
  {
    id: '02',
    issue: 'Issue #2: Dev & AI / ML',
    role: 'Full Stack & Applied AI',
    company: 'PRODUCTION APPS & ML PIPELINES',
    period: 'JUN 2024 – 2026',
    description: 'Mastered TypeScript, React, Next.js, and distributed Node.js backends (AeroLink, Vault, TubeToMd), while building NLP Knowledge Graphs, CNN+LSTM+Attention, and DistilBERT models.',
    impact: 'FULL STACK · DISTRIBUTED · AI/ML',
    color: '#db313f'
  },
  {
    id: '03',
    issue: 'Issue #3: Low-Level & Systems',
    role: 'Systems & Linux Builder',
    company: 'POST-TRADYLYTICS · GO & C/C++',
    period: 'AUG 2026 – PRESENT',
    description: 'After owning production backends at Tradylytics, fell in love with systems programming—learning C/C++ internals (see-plus-plus), Go concurrency, and shipping native Linux Wayland utilities like Scott & Scrollshot.',
    impact: 'GO · C/C++ · LINUX INTERNALS',
    color: '#bbd3fd'
  }
];

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyTop = useStickyBottomOffset(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="sec-experience"
      className="sp-section sp-sticky !h-auto"
      style={{ background: '#07090d', color: '#fff', zIndex: 30, top: stickyTop, minHeight: '110vh', paddingBottom: '10vh', border: '5px solid #E23636', boxSizing: 'border-box' }}
    >
      {/* Blueprint Grid */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Spider-Verse Ambient Dual Glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 46% 48%, rgba(226,54,54,0.18) 0%, transparent 42%), radial-gradient(circle at 55% 52%, rgba(0,183,255,0.14) 0%, transparent 45%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="sp-section-bg-text" style={{ color: 'rgba(255,255,255,0.04)' }}>Issue #02</div>
      <div className="sp-section-content px-5 sm:px-8 md:px-[10%]" style={{ display: 'block', position: 'relative', zIndex: 2, paddingTop: '96px', paddingBottom: '64px' }}>
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 mb-12">
          {/* Left Side: Title and Journey Text */}
          <div className="flex-1 lg:max-w-[65%]">
            <h2 className="sp-section-title">THE<br />ORIGIN STORY</h2>

            <div className="sp-journey-text" style={{ fontSize: '16px', lineHeight: '1.8', color: 'rgba(255,255,255,0.7)' }}>
              <p style={{ marginBottom: '12px', fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', letterSpacing: '1px', color: '#E23636' }}>
                Who are you?
              </p>
              <p style={{ marginBottom: '16px', fontWeight: 'bold', color: '#fff', fontSize: '18px' }}>
                All right, people, let's do this one last time.
              </p>
              <p style={{ marginBottom: '16px' }}>
                My name is <strong>Akshat Rauthan</strong>. Currently pursuing my <strong>B.Tech in Computer Science &amp; Engineering</strong> at COER University (8.93 CGPA), my journey started with curiosity about how software actually works beneath the surface.
              </p>
              <p style={{ marginBottom: '16px' }}>
                I began with <strong>C++ and DSA</strong>, then dove headfirst into <strong>Full Stack Development, TypeScript, and AI/ML</strong>—building everything from real-time web apps to NLP and deep-learning pipelines.
              </p>
              <p style={{ marginBottom: '16px' }}>
                At <strong>Tradylytics</strong>, owning a live production backend serving 1,000+ traders taught me what breaks at scale—and what it takes to keep services fast and reliable.
              </p>
              <p>
                Post-Tradylytics, that curiosity pulled me even deeper into <strong>Systems Programming and low-level development</strong>—exploring <strong>C, C++, Go, and Linux Wayland</strong> internals. No matter how complex the stack gets, <strong>I always dig deeper and ship</strong>.
              </p>
            </div>
          </div>

          {/* Right Side: Sticker (Hidden on mobile, large on desktop) */}
          <div className="hidden lg:flex flex-1 items-center justify-center self-center relative select-none">
            <div className="relative group cursor-pointer">
              {/* Comic-style speech bubble / label */}
              <span
                className="absolute -top-16 left-1/2 -translate-x-1/2 bg-[#FFDF00] text-black font-extrabold px-4 py-2 rounded border-2 border-black text-base uppercase tracking-wider shadow-[4px_4px_0px_#000] opacity-0 scale-75 -rotate-3 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-3 pointer-events-none whitespace-nowrap z-20"
                style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '1.5px' }}
              >
                MASK UP
              </span>
              {/* The mask_up.webp sticker */}
              <img
                src="/stickers/mask_up.webp"
                alt="Mask Up"
                className="w-100 h-100 xl:w-150 xl:h-150 object-contain transition-all duration-300 transform group-hover:scale-110 group-hover:-rotate-6"
                style={{ filter: 'drop-shadow(0 15px 25px rgba(0,0,0,0.85)) drop-shadow(0 0 20px rgba(226,54,54,0))' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = 'drop-shadow(0 20px 30px rgba(0,0,0,0.95)) drop-shadow(0 0 30px rgba(226,54,54,0.7))';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = 'drop-shadow(0 15px 25px rgba(0,0,0,0.85)) drop-shadow(0 0 20px rgba(226,54,54,0))';
                }}
                loading="lazy"
                draggable={false}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {COMIC_EXPERIENCES.map((exp, idx) => (
            <OriginStoryCard key={exp.id} exp={exp} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
