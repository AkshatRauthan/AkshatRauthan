import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Target, CheckCircle2, Compass, X } from 'lucide-react';

export interface TrainingArc {
  codename: string;
  title: string;
  timeline: string;
  purpose: string;
  goals: string[];
  doneTillNow: string[];
  progress: number;
  href: string;
  status: string;
}

interface TrainingArcCardProps {
  arc: TrainingArc;
  idx: number;
}

export function TrainingArcCard({ arc, idx }: TrainingArcCardProps) {
  const [hov, setHov] = useState(false);
  const [open, setOpen] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const lenis = (window as Window & { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();

    const handleWheel = (e: WheelEvent) => {
      const card = cardRef.current;
      if (card && card.contains(e.target as Node) && card.scrollHeight > card.clientHeight) {
        const atTop = card.scrollTop <= 0 && e.deltaY < 0;
        const atBottom = card.scrollTop + card.clientHeight >= card.scrollHeight - 1 && e.deltaY > 0;
        if (!atTop && !atBottom) return;
      }
      e.preventDefault();
    };

    const backdrop = backdropRef.current;
    backdrop?.addEventListener('wheel', handleWheel, { passive: false });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      lenis?.start();
      backdrop?.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: idx * 0.1 }}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display: 'flex',
          flexDirection: 'column',
          textAlign: 'left',
          width: '100%',
          cursor: 'pointer',
          color: 'inherit',
          background: '#fff',
          border: '3px solid #111',
          borderRadius: '4px',
          padding: '18px 20px',
          boxShadow: hov ? '7px 7px 0 #111' : '4px 4px 0 #111',
          transform: hov ? 'translate(-2px,-2px)' : 'translate(0,0)',
          transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '6px', gap: '8px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#1F8A4C',
            }}>
              {arc.codename}
            </span>
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '11px',
              fontWeight: 700,
              color: '#333',
              background: '#f2f2f2',
              border: '1.5px solid #111',
              borderRadius: '3px',
              padding: '1px 7px',
            }}>
              {arc.timeline}
            </span>
          </div>
          <span style={{
            fontFamily: "'Bangers', 'Bebas Neue', cursive",
            fontSize: '28px',
            color: '#E23636',
            lineHeight: 1,
            flexShrink: 0,
          }}>
            {arc.progress}%
          </span>
        </div>

        <p style={{ fontSize: '16px', fontWeight: 800, color: '#111', margin: '0 0 6px', lineHeight: 1.25 }}>
          {arc.title}
        </p>

        <p style={{ fontSize: '13px', color: '#444', margin: '0 0 14px', lineHeight: 1.45 }}>
          {arc.purpose}
        </p>

        <div
          role="progressbar"
          aria-valuenow={arc.progress}
          aria-valuemin={0}
          aria-valuemax={100}
          style={{
            width: '100%',
            height: '8px',
            background: '#eee',
            border: '2px solid #111',
            borderRadius: '2px',
            overflow: 'hidden',
            marginBottom: '10px',
          }}
        >
          <div style={{
            width: `${arc.progress}%`,
            height: '100%',
            background: '#1F8A4C',
            transition: 'width 0.6s ease',
          }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '8px' }}>
          <span style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#555',
          }}>
            {arc.status}
          </span>
          <span style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '11px',
            fontWeight: 800,
            color: '#E23636',
            whiteSpace: 'nowrap',
          }}>
            Goals & Progress →
          </span>
        </div>
      </motion.button>

      {/* Floating Comic Detail Card (portaled to body to escape sticky transform containing block) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
          <motion.div
            ref={backdropRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent
            onClick={() => setOpen(false)}
            onWheel={(e) => e.stopPropagation()}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              background: 'rgba(0,0,0,0.82)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              overscrollBehavior: 'contain',
            }}
          >
            <motion.div
              ref={cardRef}
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 18 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '620px',
                maxHeight: '88vh',
                overflowY: 'auto',
                overscrollBehavior: 'contain',
                WebkitOverflowScrolling: 'touch',
                touchAction: 'pan-y',
                background: '#fff',
                border: '4px solid #111',
                borderRadius: '6px',
                boxShadow: '10px 10px 0 #111',
                color: '#111',
              }}
            >
              {/* Modal Header */}
              <div style={{
                background: '#1F8A4C',
                color: '#fff',
                padding: '16px 22px',
                borderBottom: '3px solid #111',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '12px',
              }}>
                <div>
                  <span style={{
                    display: 'block',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#FFE600',
                    marginBottom: '4px',
                  }}>
                    {arc.codename} · {arc.timeline} · {arc.status}
                  </span>
                  <h4 style={{
                    fontFamily: "'Bangers', 'Bebas Neue', cursive",
                    fontSize: '28px',
                    letterSpacing: '1px',
                    margin: 0,
                    lineHeight: 1.05,
                  }}>
                    {arc.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close details"
                  style={{
                    background: '#111',
                    color: '#fff',
                    border: '2px solid #111',
                    borderRadius: '4px',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Body */}
              <div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {/* Progress */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#444' }}>
                      Calibration Progress
                    </span>
                    <span style={{ fontFamily: "'Bangers', cursive", fontSize: '22px', color: '#E23636' }}>
                      {arc.progress}%
                    </span>
                  </div>
                  <div style={{ height: '10px', background: '#eee', border: '2px solid #111', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${arc.progress}%`, height: '100%', background: '#1F8A4C' }} />
                  </div>
                </div>

                {/* Purpose */}
                <div style={{ background: '#f7f7f7', border: '2px solid #111', borderRadius: '4px', padding: '12px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#111', marginBottom: '6px' }}>
                    <Compass size={15} color="#00B7FF" />
                    Purpose
                  </div>
                  <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.55, color: '#222' }}>
                    {arc.purpose}
                  </p>
                </div>

                {/* Clear Goals */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#111', marginBottom: '8px' }}>
                    <Target size={15} color="#E23636" />
                    Clear Goals
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {arc.goals.map((goal) => (
                      <li key={goal} style={{ fontSize: '13.5px', lineHeight: 1.5, color: '#2a2a2a' }}>
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* What I Have Done Till Now */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#111', marginBottom: '8px' }}>
                    <CheckCircle2 size={15} color="#1F8A4C" />
                    What I&apos;ve Done Till Now
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {arc.doneTillNow.map((item) => (
                      <li key={item} style={{ fontSize: '13.5px', lineHeight: 1.5, color: '#2a2a2a' }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer CTA */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '6px', borderTop: '2px solid rgba(0,0,0,0.1)' }}>
                  <a
                    href={arc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      background: '#111',
                      color: '#fff',
                      textDecoration: 'none',
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: '15px',
                      letterSpacing: '1.5px',
                      borderRadius: '4px',
                      boxShadow: '3px 3px 0 #E23636',
                    }}
                  >
                    Open GitHub Repository
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

export default TrainingArcCard;
