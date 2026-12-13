import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ComicBookCover } from './ComicBookCover';
import type { ComicProject } from './types';

interface ProjectCarouselOverlayProps {
  projects: ComicProject[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  onOpenBook: () => void;
}

export function ProjectCarouselOverlay({
  projects,
  currentIndex,
  onIndexChange,
  onClose,
  onOpenBook,
}: ProjectCarouselOverlayProps) {
  const project = projects[currentIndex];
  const total = projects.length;

  const goPrev = () => onIndexChange((currentIndex - 1 + total) % total);
  const goNext = () => onIndexChange((currentIndex + 1) % total);

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const audio = new Audio('/book_changing.wav');
    audio.volume = 0.5;
    audio.play().catch((err) => console.warn('Book change audio play blocked:', err));
  }, [currentIndex]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[9998] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(12px)' }}
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 p-2 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/50 transition-colors"
        aria-label="Close carousel"
      >
        <X size={20} />
      </button>

      <div
        className="relative w-full max-w-3xl px-6 flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Project title */}
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="text-center mb-8"
          >
            <span className="font-['Bebas_Neue'] text-sm tracking-[0.4em] text-[#E23636]">
              {project.issue}
            </span>
            <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl text-white tracking-wide mt-1">
              {project.title}
            </h2>
            <p className="font-['DM_Sans'] text-sm text-white/50 mt-2 italic max-w-md mx-auto">
              {project.tagline}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Carousel row: nav + book + nav */}
        <div className="flex items-center justify-center gap-4 md:gap-8 w-full">
          <button
            onClick={goPrev}
            className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-[#E23636] hover:bg-[#E23636]/10 transition-all group"
            aria-label="Previous project"
          >
            <ChevronLeft size={28} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.85, rotateY: -20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.85, rotateY: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="flex-shrink-0"
            >
              <ComicBookCover
                project={project}
                size="lg"
                onClick={onOpenBook}
              />
              <p className="text-center mt-3 font-['Bebas_Neue'] text-[10px] tracking-[0.25em] text-white/35 uppercase">
                Click to open book
              </p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={goNext}
            className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-[#E23636] hover:bg-[#E23636]/10 transition-all group"
            aria-label="Next project"
          >
            <ChevronRight size={28} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center gap-2 mt-10">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => onIndexChange(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === currentIndex ? 24 : 8,
                height: 8,
                background: i === currentIndex ? '#E23636' : 'rgba(255,255,255,0.25)',
              }}
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
        </div>

        <span className="mt-3 font-['Bebas_Neue'] text-[10px] tracking-[0.3em] text-white/25">
          {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </motion.div>,
    document.body
  );
}
