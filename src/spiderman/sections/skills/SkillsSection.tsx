import { useRef } from 'react';
import { LoadoutCard, type ArsenalLoadout } from './LoadoutCard';
import { TrainingArcCard, type TrainingArc } from './TrainingArcCard';
import { SpiderRadar } from './SpiderRadar';
import { useStickyBottomOffset } from '../../hooks/useStickyBottomOffset';

const ARSENAL_LOADOUTS: ArsenalLoadout[] = [
  {
    codename: 'Backend Development',
    subtitle: 'Iron Spider Core',
    issue: 'Gear #01',
    accent: '#E23636',
    flavor: 'Production-hardened distributed systems — built to survive 1k+ users, broker outages, and concurrent seat races.',
    groups: [
      {
        label: 'Languages & Frameworks',
        items: ['Node.js', 'TypeScript', 'Go', 'Express.js', 'FastAPI'],
      },
      {
        label: 'Messaging & Real-Time',
        items: ['gRPC', 'Kafka', 'RabbitMQ', 'WebSockets', 'Socket.IO', 'BullMQ'],
      },
      {
        label: 'Databases & Caching',
        items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis Pub/Sub'],
      },
      {
        label: 'Infra & Security',
        items: ['Docker', 'Kubernetes', 'OpenBao', 'Nginx'],
      },
    ],
    span: 'wide',
  },
  {
    codename: 'Systems Programming',
    subtitle: 'Symbiote Low-Level',
    issue: 'Gear #02',
    accent: '#1F8A4C',
    flavor: 'Close-to-the-metal Linux utilities and low-latency tooling — Wayland input injection, CPU inference, and systems C/C++ & Go.',
    groups: [
      {
        label: 'Languages',
        items: ['C++', 'C', 'Go'],
      },
      {
        label: 'Linux & Desktop Native',
        items: ['Linux / Wayland', 'GNOME Mutter', 'ydotool (/dev/uinput)', 'whisper.cpp'],
      },
      {
        label: 'Observability & Load',
        items: ['k6 Load Testing', 'Prometheus', 'GitHub Actions'],
      },
    ],
    span: 'narrow',
  },
  {
    codename: 'Full Stack Development',
    subtitle: 'Stark Web-Frame',
    issue: 'Gear #03',
    accent: '#00B7FF',
    flavor: 'End-to-end web & cross-platform products — from React 19 & Next.js 15 dashboards to MV3 extensions and offline Flutter apps.',
    groups: [
      {
        label: 'Frontend & State',
        items: ['React 19', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'Zustand'],
      },
      {
        label: 'Data, Auth & Media',
        items: ['Drizzle ORM', 'Prisma', 'Clerk', 'WebRTC'],
      },
      {
        label: 'Cross-Platform & Extensions',
        items: ['Flutter & Dart', 'Chrome MV3'],
      },
    ],
    span: 'narrow',
  },
  {
    codename: 'AI / ML',
    subtitle: 'Parker Intel Unit',
    issue: 'Gear #04',
    accent: '#FFE600',
    flavor: 'Applied NLP, Transformers, and deep-learning pipelines — from RAG study engines to 1.8M-review DistilBERT sentiment models.',
    groups: [
      {
        label: 'Deep Learning & Models',
        items: ['PyTorch', 'TensorFlow', 'Transformers', 'DistilBERT', 'CNN + LSTM + Attention'],
      },
      {
        label: 'GenAI & NLP',
        items: ['RAG Pipelines', 'Llama 3.3 (NIM)', 'Groq Whisper', 'Knowledge Graphs'],
      },
      {
        label: 'Core ML',
        items: ['Python', 'Scikit-learn'],
      },
    ],
    span: 'narrow',
  },
];

const TRAINING_ARCS: TrainingArc[] = [
  {
    codename: 'Systems & Low Latency',
    title: 'See-Plus-Plus — C & C++ Systems Programming',
    timeline: 'Nov 2026 – Present',
    purpose: 'Going beyond abstractions to understand how memory, pointers, compilers, and Linux binaries behave under the hood for low-latency coding.',
    goals: [
      'Master manual memory management, pointer arithmetic, and cache-friendly data layouts in C and C++.',
      'Build fluency with Clang, CMake, AddressSanitizer/UBSan, and Linux systems debugging.',
      'Progress from C foundations into zero-overhead C++ abstractions and low-latency systems code.',
    ],
    doneTillNow: [
      'Completed Stage 1: C Foundations & Toolchain setup with Clang, CMake, and .clang-format.',
      'Built hands-on memory safety and out-of-bounds pointer access labs.',
      'Documented low-level notes and binary behavior experiments in /docs.',
    ],
    progress: 15,
    href: 'https://github.com/AkshatRauthan/see-plus-plus',
    status: 'STAGE 1 · IN PROGRESS',
  },
  {
    codename: 'Go Backend & Linux',
    title: 'Get-Set-Go — Go Concurrency & Services',
    timeline: 'Aug 2026 – Present',
    purpose: 'A 7-phase roadmap to master Go for single-binary backend services, concurrent pipelines, and native Linux desktop utilities.',
    goals: [
      'Master goroutines, channels, context cancellation, and net/http backend patterns.',
      'Build native Linux system tools using syscall, os/exec, signals, and /proc.',
      'Ship production-grade gRPC, WebSocket, and Redis-backed Go services.',
    ],
    doneTillNow: [
      'Completed Phase 1 (Fundamentals), Phase 2 (Concurrency & stdlib), and Phase 3 (Backend Development).',
      'Shipped Scott (offline Wayland speech-to-text in Go) and Scrollshot (GNOME Wayland scrolling screenshots in Go).',
      'Built AeroLink’s real-time Go + Kafka flight-data streaming pipeline.',
    ],
    progress: 65,
    href: 'https://github.com/AkshatRauthan/get-set-go',
    status: 'PHASE 3/7 · SHIPPING',
  },
  {
    codename: 'Algorithms & Problem Solving',
    title: 'Decode DSA 2.0 With C++',
    timeline: 'Aug 2023 – May 2024',
    purpose: 'Sharpening algorithmic thinking, time/space complexity analysis, and C++ STL fluency for high-throughput backend and systems problems.',
    goals: [
      'Build rock-solid intuition across arrays, binary search, recursion, trees, graphs, and dynamic programming.',
      'Write clean, optimal C++ solutions with predictable memory and latency.',
    ],
    doneTillNow: [
      'Completed 22+ structured modules covering C++ basics, pointers, 1D/2D vectors, and strings.',
      'Implemented and practiced Bubble, Selection, and Insertion Sort plus Binary Search problem sets.',
    ],
    progress: 72,
    href: 'https://github.com/AkshatRauthan/Decode-DSA-2.0-With-Cpp',
    status: '22+ MODULES DONE',
  },
  {
    codename: 'Full Stack & Type Systems',
    title: 'Full Stack Development & TypeScript',
    timeline: 'Jun 2024 – Dec 2024',
    purpose: 'Mastering web fundamentals and strict TypeScript type-level programming to architect reliable, maintainable full-stack applications.',
    goals: [
      'Bridge core browser fundamentals (HTML/CSS/JS) with modern React, Next.js, and Node.js architectures.',
      'Apply TypeScript classes, interfaces, abstract classes, generics, and type narrowing across production repos.',
    ],
    doneTillNow: [
      'Completed 23+ Full Stack modules (HTML, CSS, Bootstrap, JavaScript) and 8 TypeScript deep-dive modules.',
      'Led legacy JS-to-TS migration at Tradylytics and built Vault, AeroLink, TubeToMd, and GitHub Profile Analyser.',
    ],
    progress: 100,
    href: 'https://github.com/AkshatRauthan/Full_Stack_Development',
    status: 'COMPLETED · PRODUCTION READY',
  },
];

const HUD_STATS = [
  { label: 'SYNC', value: 'ONLINE' },
  { label: 'CLASS', value: 'BACKEND + AI' },
  { label: 'SUIT', value: 'MK-2026' },
  { label: 'RANGE', value: 'SYSTEMS → AI' },
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyTop = useStickyBottomOffset(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="sec-skills"
      className="sp-section sp-sticky !h-auto"
      style={{ background: '#0D1B2A', color: '#fff', zIndex: 55, top: stickyTop, minHeight: '110vh', paddingBottom: '10vh', border: '5px solid #1F8A4C', boxSizing: 'border-box' }}
    >
      <style>{`
        /* Styles that cannot be declared inline: pseudo-elements, @keyframes */
        .sp-arsenal-wrap-new {
          flex: 1;
          overflow-x: hidden;
          padding: 0 8% 0;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.25) transparent;
          position: relative;
        }
        .sp-arsenal-wrap-new::-webkit-scrollbar { width: 6px; }
        .sp-arsenal-wrap-new::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.2); border-radius: 3px;
        }
        .sp-arsenal-wrap-new::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
          background-size: 45px 45px;
          pointer-events: none;
          z-index: 0;
        }

        @media (max-width:1200px) and (min-width:901px) {
          .sp-arsenal-grid-new { grid-template-columns: 3fr 2fr !important; }
        }
        @media (max-width:900px) {
          .sp-arsenal-grid-new { grid-template-columns: 1fr !important; }
          .sp-arsenal-grid-new > * { grid-column: 1 !important; }
          .sp-arsenal-arcs-new { grid-template-columns: 1fr !important; }
        }
        @media (max-width:640px) {
          .sp-arsenal-wrap-new { padding: 0 6% 0; }
        }
      `}</style>

      {/* Watermark */}
      <div className="sp-section-bg-text">Issue #05</div>

      <div className="sp-arsenal-wrap-new">
        {/* Web strands background */}
        <svg
          aria-hidden="true"
          style={{ position: 'absolute', top: 0, left: 0, width: '400px', height: '400px', pointerEvents: 'none', zIndex: 0, opacity: 0.1 }}
          viewBox="0 0 400 400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g stroke="#fff" strokeWidth="1.2" fill="none">
            <line x1="0" y1="0" x2="400" y2="400" /><line x1="0" y1="0" x2="250" y2="400" />
            <line x1="0" y1="0" x2="120" y2="400" /><line x1="0" y1="0" x2="400" y2="250" />
            <line x1="0" y1="0" x2="400" y2="120" /><line x1="0" y1="0" x2="0" y2="400" />
            <line x1="0" y1="0" x2="400" y2="0" />
            <ellipse cx="0" cy="0" rx="90" ry="90" />
            <ellipse cx="0" cy="0" rx="180" ry="180" />
            <ellipse cx="0" cy="0" rx="280" ry="280" />
            <ellipse cx="0" cy="0" rx="370" ry="370" />
          </g>
        </svg>

        {/* Hero Details + Top-Right Spider Web */}
        <div
          className="sp-section-content"
          style={{
            display: 'block',
            position: 'relative',
            zIndex: 2,
            paddingTop: '72px',
            paddingBottom: 0,
            marginBottom: '36px',
            paddingLeft: 0,
            paddingRight: 0,
          }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 w-full">
            <div className="w-full md:w-[54%] flex-shrink-0">
              <span className="sp-section-intro">equipped</span>
              <h2 className="sp-section-title">Spider<br />Arsenal</h2>
              <p className="sp-section-desc" style={{ maxWidth: '540px', marginBottom: '24px' }}>
                Every web-head has a utility belt. Mine is built for production backends, distributed systems,
                full-stack apps, and applied AI — from Go &amp; C++ on Linux Wayland to Kafka microservices and Transformer pipelines.
              </p>

              {/* HUD Stats */}
              <div
                aria-label="Hero status readout"
                style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}
              >
                {HUD_STATS.map((stat) => (
                  <div key={stat.label} style={{
                    background: '#fff',
                    border: '2.5px solid #111',
                    borderRadius: '3px',
                    padding: '8px 16px',
                    boxShadow: '3px 3px 0 #111',
                    fontFamily: "'Bebas Neue', sans-serif",
                    letterSpacing: '2px',
                    minWidth: '110px',
                  }}>
                    <span style={{ display: 'block', fontSize: '9px', color: '#888', marginBottom: '2px' }}>
                      {stat.label}
                    </span>
                    <span style={{ fontSize: '15px', color: '#111' }}>
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full md:w-[44%] flex justify-center md:justify-end">
              <SpiderRadar />
            </div>
          </div>
        </div>

        {/* Comic Panel Grid */}
        <div
          className="sp-arsenal-grid-new"
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'grid',
            gridTemplateColumns: '2.6fr 2.4fr 2.4fr 1.8fr',
            gap: '18px',
            marginBottom: '40px',
            padding: '0 0',
          }}
        >
          {ARSENAL_LOADOUTS.map((loadout, idx) => (
            <LoadoutCard key={loadout.codename} loadout={loadout} idx={idx} />
          ))}
        </div>

        {/* Spidey-Sense Training Arcs */}
        <section
          aria-labelledby="spidey-sense-heading"
          style={{
            position: 'relative',
            zIndex: 2,
            borderTop: '3px dashed rgba(255,255,255,0.2)',
            paddingTop: '32px',
            marginBottom: '0',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '12px 20px', marginBottom: '20px' }}>
            <h3 id="spidey-sense-heading" style={{
              fontFamily: "'Bangers','Bebas Neue',cursive",
              fontSize: '30px',
              letterSpacing: '2px',
              margin: 0,
              color: '#fff',
              textShadow: '2px 2px 0 rgba(0,0,0,0.25)',
            }}>
              Spidey-Sense Calibration
            </h3>
          </div>
          <div className="sp-arsenal-arcs-new" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '16px' }}>
            {TRAINING_ARCS.map((arc, idx) => (
              <TrainingArcCard key={arc.href} arc={arc} idx={idx} />
            ))}
          </div>
          <p style={{ marginTop: '24px', fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontStyle: 'italic', letterSpacing: '0.3px' }}>
            * Yes, I read the comics AND the release notes. Uncle Ben would want me to ship clean code.
          </p>
        </section>
      </div>
    </section>
  );
}