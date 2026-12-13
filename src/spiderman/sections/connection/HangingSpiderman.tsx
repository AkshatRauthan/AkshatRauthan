import { useRef, useState, useEffect, useCallback } from 'react';
import { useInView } from 'framer-motion';
import { useVerletPhysics } from '../../hooks/useVerletPhysics';
import type { Particle } from '../../utils/physics';

export function HangingSpiderman() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isCompact, setIsCompact] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 1100 : false
  );

  useEffect(() => {
    const handleResize = () => setIsCompact(window.innerWidth < 1100);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const width = isCompact ? 190 : 360;
  const height = isCompact ? 340 : 650;
  const spideyWidth = isCompact ? 120 : 220;
  const spideyHeight = isCompact ? 155 : 280;
  const spideyWebOffset = isCompact ? 22 : 40;
  const numParticles = 22;

  const isInView = useInView(containerRef, { once: false, amount: 0.1 });

  // DOM update callback that runs inside the requestAnimationFrame loop in the hook
  const handleTick = useCallback((particles: Particle[]) => {
    if (!containerRef.current) return;
    const chars = containerRef.current.querySelectorAll('.spidey-web-char');
    const spidey = containerRef.current.querySelector('.spidey-body') as HTMLElement;

    // Reset visibility
    for (let j = 0; j < chars.length; j++) {
      (chars[j] as HTMLElement).style.display = 'none';
    }

    let charIdx = 0;
    const step = isCompact ? 4 : 6;
    let distanceBuffer = 0;

    // Place character segments along web path
    for (let i = 0; i < numParticles - 1; i++) {
      const p1 = particles[i];
      const p2 = particles[i + 1];
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const segmentLen = Math.sqrt(dx * dx + dy * dy);
      let distOnSegment = distanceBuffer;
      
      while (distOnSegment < segmentLen && charIdx < chars.length) {
        const t = distOnSegment / (segmentLen || 1);
        const cx = p1.x + dx * t;
        const cy = p1.y + dy * t;
        const char = chars[charIdx] as HTMLElement;
        if (char) {
          char.style.display = 'inline-block';
          char.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        }
        charIdx++;
        distOnSegment += step;
      }
      distanceBuffer = distOnSegment - segmentLen;
    }

    // Hide unused segments
    for (let j = charIdx; j < chars.length; j++) {
      (chars[j] as HTMLElement).style.display = 'none';
    }

    // Position and rotate Spider-Man image based on angle of last web link
    if (spidey && particles.length >= numParticles) {
      const p = particles[numParticles - 1];
      const pPrev = particles[numParticles - 2];
      const dx = p.x - pPrev.x;
      const dy = p.y - pPrev.y;
      const angleRad = Math.atan2(dx, dy);
      const angleDeg = -angleRad * (180 / Math.PI);
      spidey.style.transform = `translate3d(${p.x - spideyWidth / 2}px, ${p.y - spideyWebOffset}px, 0) rotate(${angleDeg}deg)`;
    }
  }, [isCompact, spideyWidth, spideyWebOffset]);

  const {
    isDragging,
    handleMouseMove,
    handleTouchMove,
    handleMouseEnter,
    handleMouseLeave,
    handleTouchStart,
    handleTouchEnd,
    handleSpideyMouseDown,
    handleSpideyTouchStart,
  } = useVerletPhysics({
    numParticles,
    width,
    height,
    spideyHeight,
    spideyWebOffset,
    isMobile: isCompact,
    isInView,
    onTick: handleTick,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (isDragging) {
      if (!audioRef.current) {
        audioRef.current = new Audio('/woo_hoo_sound_effect.wav');
        audioRef.current.loop = true;
        audioRef.current.volume = 0.55;
      }
      audioRef.current.play().catch((err) => console.warn('Woohoo audio play blocked:', err));
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  }, [isDragging]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="absolute top-0 right-1 sm:right-6 xl:right-20 pointer-events-none"
      style={{ width: `${width}px`, height: `${height}px`, zIndex: 100, overflow: 'visible' }}
    >
      <div className="absolute inset-0 pointer-events-auto" />
      {Array.from({ length: 450 }).map((_, i) => (
        <span
          key={i}
          className="spidey-web-char absolute font-mono select-none pointer-events-none"
          style={{
            fontSize: isCompact ? '13px' : '17px',
            fontWeight: '900',
            color: '#fff',
            textShadow: '0px 2px 4px rgba(0,0,0,0.8), 0px 0px 3px rgba(255,255,255,0.8)',
            transformOrigin: 'center center',
            display: 'none',
            width: '20px',
            height: '20px',
            lineHeight: '20px',
            textAlign: 'center',
            left: -10,
            top: -10,
            zIndex: 10,
          }}
        >
          0
        </span>
      ))}
      <div
        className={`spidey-body absolute pointer-events-auto ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{
          width: `${spideyWidth}px`,
          height: `${spideyHeight}px`,
          transformOrigin: `center ${spideyWebOffset}px`,
          left: 0,
          top: 0,
          zIndex: 20,
        }}
        onMouseDown={handleSpideyMouseDown}
        onTouchStart={handleSpideyTouchStart}
      >
        <img
          src="/stickers/sticker_07.webp"
          alt="Hanging Spider-Man"
          className="w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
          loading="lazy"
          draggable={false}
        />
      </div>
    </div>
  );
}
export default HangingSpiderman;
