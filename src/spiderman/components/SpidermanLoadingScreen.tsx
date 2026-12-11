import { motion } from "framer-motion";
import { useAssetPreloader } from "../hooks/useAssetPreloader";
import { COVER_IMAGES, SAGA_STICKERS } from '../sections/projects/types';

// Declare asset preloading arrays outside the component to preserve static references across re-renders
const IMAGES_TO_PRELOAD = [
  '/spiderman.webp',
  '/1.webp',
  '/loading-spider.webp',
  ...COVER_IMAGES,
  ...Object.values(SAGA_STICKERS),
];

const FONTS_TO_LOAD = [
  '12px "Bebas Neue"',
  '12px "DM Sans"',
  '12px "Hey Comic"'
];

interface SpidermanLoadingScreenProps {
  onComplete: () => void;
}

function getStatusLabel(progress: number): string {
  if (progress < 35) return 'BOOTING DISTRIBUTED CORE...';
  if (progress < 70) return 'WEAVING SPIDER-WEB...';
  if (progress < 98) return 'CALIBRATING SPIDEY-SENSE...';
  return 'SYSTEMS ONLINE';
}

export function SpidermanLoadingScreen({ onComplete }: SpidermanLoadingScreenProps) {
  const progress = useAssetPreloader({
    images: IMAGES_TO_PRELOAD,
    fonts: FONTS_TO_LOAD,
    duration: 2600,
    intervalTime: 25,
    onComplete,
  });

  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.06,
        filter: 'blur(10px)',
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#07090d',
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        overflow: 'hidden',
      }}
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
        }}
      />

      {/* Center Stage */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '22px',
          width: '100%',
          maxWidth: '340px',
        }}
      >
        {/* Emblem with Rotating HUD Ring & Pulse */}
        <div
          style={{
            position: 'relative',
            width: '164px',
            height: '164px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Outer rotating segmented ring */}
          <motion.svg
            viewBox="0 0 160 160"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          >
            <circle
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="rgba(0,183,255,0.35)"
              strokeWidth="1.5"
              strokeDasharray="24 12 8 12"
            />
          </motion.svg>

          {/* Inner counter-rotating ring */}
          <motion.svg
            viewBox="0 0 160 160"
            animate={{ rotate: -360 }}
            transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            style={{ position: 'absolute', inset: '12px', width: 'calc(100% - 24px)', height: 'calc(100% - 24px)' }}
          >
            <circle
              cx="80"
              cy="80"
              r="72"
              fill="none"
              stroke="rgba(226,54,54,0.45)"
              strokeWidth="1.5"
              strokeDasharray="16 20"
            />
          </motion.svg>

          <motion.img
            src="/loading-spider.webp"
            alt="Akshat Rauthan Loading Emblem"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: [0.96, 1.03, 0.96], opacity: 1 }}
            transition={{
              opacity: { duration: 0.35 },
              scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{
              width: '104px',
              height: 'auto',
              filter: 'drop-shadow(0 0 22px rgba(226,54,54,0.45))',
              position: 'relative',
              zIndex: 2,
            }}
          />
        </div>

        {/* Name & Subtitle */}
        <div style={{ textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '30px',
              letterSpacing: '0.24em',
              color: '#fff',
              lineHeight: 1,
              textShadow: '-2px 0 0 rgba(0,183,255,0.65), 2px 0 0 rgba(226,54,54,0.65)',
            }}
          >
            AKSHAT RAUTHAN
          </motion.div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '10.5px',
              fontWeight: 700,
              letterSpacing: '0.22em',
              color: 'rgba(255,255,255,0.55)',
              marginTop: '6px',
              textTransform: 'uppercase',
            }}
          >
            {getStatusLabel(progress)}
          </div>
        </div>

        {/* Sleek Razor Progress Bar + Counter */}
        <div style={{ width: '100%' }}>
          <div
            style={{
              width: '100%',
              height: '5px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '9999px',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #E23636 0%, #00B7FF 100%)',
                borderRadius: '9999px',
                boxShadow: '0 0 14px rgba(0,183,255,0.75)',
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '8px',
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '14px',
              letterSpacing: '2px',
            }}
          >
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>PORTFOLIO // MK-2026</span>
            <span style={{ color: '#00B7FF', fontVariantNumeric: 'tabular-nums' }}>{progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
export default SpidermanLoadingScreen;
