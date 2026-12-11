import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import RevealCanvas from '../spiderman/components/RevealCanvas';
import { useWindowResize } from '../spiderman/hooks/useWindowResize';

interface SpiderRevealProps {
  onBack?: () => void;
}

export default function SpiderReveal({ onBack }: SpiderRevealProps) {
  const isMobile = useWindowResize(700, 80);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [revealProgress, setRevealProgress] = useState(0);
  const [isUnmasked, setIsUnmasked] = useState(false);
  const [loading, setLoading] = useState(true);

  // --- Audio setup for the theme ---
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create the audio element only once
    if (!audioRef.current) {
      const audio = new Audio('/bully-maguire-theme.mp3');
      audio.loop = true;          // loop the theme
      audio.volume = 0.5;         // adjust as needed
      audioRef.current = audio;
    }

    // Cleanup: stop and release on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = ''; // release resource
        audioRef.current = null;
      }
    };
  }, []);

  // Play/pause based on soundEnabled and interaction state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (soundEnabled && hasInteracted) {
      // Resume if paused, but only if user has started revealing
      audio.play().catch((err) => {
        // Autoplay may still be blocked; we'll catch and ignore
        console.warn('Audio play blocked:', err);
      });
    } else {
      audio.pause();
    }
  }, [soundEnabled, hasInteracted]);

  // Toggle sound (mute/unmute)
  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  // This function replaces the old web‑sound generator.
  // It is called from the canvas on every brush move (with a `speed` param).
  // We use it to start the theme on the very first interaction.
  const handleInteractionSound = useCallback((_speed: number) => {
    if (!hasInteracted) {
      setHasInteracted(true);          // will trigger the useEffect above to start audio
      // Optionally, you can also start the audio immediately here:
      // if (soundEnabled && audioRef.current) {
      //   audioRef.current.play().catch(() => {});
      // }
    }
    // ignore `_speed` – we only care about starting the theme
  }, [hasInteracted]);

  // Callback from RevealCanvas for progress
  const handleRevealProgress = useCallback((progress: number) => {
    setRevealProgress(progress);
    if (progress > 0 && !hasInteracted) {
      setHasInteracted(true);
    }
  }, [hasInteracted]);

  return (
    <div className="relative w-full h-screen bg-[#0C0C0D] overflow-hidden select-none">
      {/* Preloader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0C0C0D] z-50 flex flex-col items-center justify-center gap-4"
          >
            <div className="w-12 h-12 border-4 border-[#E23636] border-t-transparent rounded-full animate-spin" />
            <p className="font-['Bebas_Neue'] text-2xl tracking-[4px] text-white">Preloading the Mask...</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="absolute inset-0 w-full h-full z-10"
        style={{ pointerEvents: isMobile ? 'none' : 'auto' }}
      >
        <RevealCanvas
          isUnmasked={isUnmasked}
          bottomImageSrc="/spiderman.webp"
          topImageSrc="/1.webp"
          brushMinRadius={85}
          brushMaxFactor={85}
          trailAlphaFactor={0.9}
          // --- Audio props replaced ---
          soundEnabled={false}                 // we don't need the canvas to generate web sounds
          playWebSound={handleInteractionSound} // pass our custom function (ignores speed)
          onRevealProgress={handleRevealProgress}
          onLoadingChange={setLoading}
          fillParent={true}
          className="w-full h-full block cursor-crosshair"
        />
      </div>

      {/* Grid Overlay etc. – unchanged */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.5))] pointer-events-none z-20" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:45px_45px] pointer-events-none z-20" />

      {/* Header */}
      <div className="relative z-30 flex items-center justify-between p-6 bg-gradient-to-b from-black/90 to-transparent">
        <button
          onClick={onBack}
          className="pointer-events-auto flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/15 backdrop-blur border border-white/10 rounded-full text-white text-sm font-semibold tracking-wider transition-all duration-300 transform active:scale-95"
        >
          <ArrowLeft className="w-4 h-4 text-[#E23636]" /> Back
        </button>

        <h1 className="font-['Bebas_Neue'] text-xl sm:text-2xl md:text-6xl text-white tracking-[2px] sm:tracking-[4px] md:tracking-[6px] text-center px-2">
          WHO IS <span className="text-[#E23636]">SPIDER-MAN?</span>
        </h1>

        <div className="flex flex-col gap-3 items-end">
          <button
            onClick={toggleSound}
            className="pointer-events-auto w-11 h-11 bg-white/5 hover:bg-[#E23636]/20 border border-white/10 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5 text-[#00B7FF]" /> : <VolumeX className="w-5 h-5 text-white/40" />}
          </button>

          <button
            onClick={() => setIsUnmasked(!isUnmasked)}
            className="md:hidden pointer-events-auto flex items-center justify-center px-3 py-2 bg-white/5 hover:bg-[#E23636]/20 border border-white/10 rounded-xl text-white transition-all duration-300 active:scale-90 font-['Bebas_Neue'] text-xs tracking-wider gap-1.5"
            title="Toggle Mask"
          >
            <Eye className="w-4 h-4 text-[#E23636]" />
            {isUnmasked ? "MASK" : "UNMASK"}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 w-96 h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#E23636] via-red-500 to-[#FFCC00]"
          animate={{ width: `${revealProgress}%` }}
        />
      </div>

      {/* Floating Section Info */}
      <div className="absolute bottom-16 left-6 z-30 pointer-events-none text-left">
        <h3 className="font-['Bebas_Neue'] text-lg text-white/80 tracking-[3px] uppercase">
          THE <span className="text-[#E23636]">UNMASKING</span> RAY
        </h3>
        <p className="text-[10px] tracking-[2px] text-white/40 uppercase font-['DM_Sans'] mt-0.5">
          Swipe over the suit to reveal the man
        </p>
      </div>

      {/* Instructions – hidden after first interaction */}
      <AnimatePresence>
        {!hasInteracted && !loading && !isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 bg-black/80 backdrop-blur-xl border border-[#E23636]/40 px-8 py-6 rounded-3xl text-center max-w-xs"
          >
            <div className="mx-auto w-12 h-12 bg-[#E23636]/10 rounded-full flex items-center justify-center mb-4">
              <Eye className="w-6 h-6 text-[#E23636]" />
            </div>
            <p className="font-['Bebas_Neue'] text-xl text-white">Unmask the Hero</p>
            <p className="text-white/70 text-sm mt-2">Drag mouse or finger across the suit to reveal Peter Parker</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 z-30 text-center text-white/40 text-xs tracking-widest font-mono">
        THE MAN BEHIND THE MASK
      </div>
    </div>
  );
}