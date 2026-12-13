import { motion } from 'framer-motion';
import { ArrowLeft, Code2, ExternalLink, X } from 'lucide-react';
import type { ComicProject } from './types';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface OpenComicBookProps {
  project: ComicProject;
  onBack: () => void;
  onClose: () => void;
}

export function OpenComicBook({ project, onBack, onClose }: OpenComicBookProps) {
  const textDark = project.color === '#FFE600';

  useEffect(() => {
    const audio = new Audio('/page_flip.wav');
    audio.volume = 0.55;
    audio.play().catch((err) => console.warn('Page flip audio play blocked:', err));
  }, []);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-start md:justify-center overflow-y-auto p-4 pt-24 md:p-8"
      style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(16px)' }}
      onClick={onClose}
    >
      {/* Mobile Top Navigation */}
      <div 
        className="md:hidden fixed top-0 left-0 right-0 h-16 z-[10000] flex items-center justify-between px-6 border-b"
        style={{
          background: 'rgba(10, 10, 10, 0.85)',
          backdropFilter: 'blur(12px)',
          borderColor: 'rgba(255, 255, 255, 0.08)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-['Bebas_Neue'] text-base tracking-widest text-white/70 hover:text-white active:scale-95 transition-all"
        >
          <ArrowLeft size={18} className="text-[#E23636]" />
          Back
        </button>
        
        <button
          onClick={onClose}
          className="flex items-center gap-2 font-['Bebas_Neue'] text-base tracking-widest text-[#E23636] hover:text-[#ff4d4d] active:scale-95 transition-all"
        >
          Close
          <X size={18} />
        </button>
      </div>

      <motion.div
        initial={{ rotateY: -90, opacity: 0, scale: 0.8 }}
        animate={{ rotateY: 0, opacity: 1, scale: 1 }}
        exit={{ rotateY: 90, opacity: 0, scale: 0.8 }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        className="relative w-full max-w-4xl my-auto"
        style={{ perspective: 1200 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Back button (Desktop) */}
        <button
          onClick={onBack}
          className="hidden md:flex absolute -top-12 left-0 items-center gap-2 font-['Bebas_Neue'] text-sm tracking-widest text-white/50 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          Back to shelf
        </button>

        {/* Close button (Desktop) */}
        <button
          onClick={onClose}
          className="hidden md:flex absolute -top-12 right-0 items-center gap-2 font-['Bebas_Neue'] text-sm tracking-widest text-white/50 hover:text-white transition-colors"
        >
          Close
          <X size={16} />
        </button>

        {/* Open book spread */}
        <div
          className="flex flex-col md:flex-row rounded-sm overflow-hidden"
          style={{
            boxShadow: '0 30px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.08)',
            minHeight: 480,
          }}
        >
          {/* Left page — cover */}
          <div
            className="md:w-2/5 relative overflow-hidden flex-shrink-0"
            style={{ backgroundColor: project.color, minHeight: 280 }}
          >
            <img
              src={project.coverImage}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover opacity-80"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to bottom, transparent 30%, ${project.color} 100%)`,
              }}
            />
            <div className="relative z-10 p-6 md:p-8 flex flex-col justify-end h-full min-h-[280px]">
              <span className="font-['Bebas_Neue'] text-xs tracking-[0.4em] text-white/60 mb-2">
                {project.issue}
              </span>
              <h2
                className="font-['Bebas_Neue'] text-4xl md:text-5xl leading-none uppercase tracking-wide"
                style={{ color: textDark ? '#161d16' : '#fff' }}
              >
                {project.title}
              </h2>
              <p
                className="mt-3 font-['DM_Sans'] text-sm italic opacity-75"
                style={{ color: textDark ? '#161d16' : 'rgba(255,255,255,0.8)' }}
              >
                {project.tagline}
              </p>
              {(project.status || project.category) && (
                <div className="flex gap-2 mt-4">
                  {project.status && (
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border border-white/30 text-white/80">
                      {project.status}
                    </span>
                  )}
                  {project.category && (
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-white/10 text-white/60">
                      {project.category}
                    </span>
                  )}
                </div>
              )}
            </div>
            {/* Page crease shadow */}
            <div
              className="absolute right-0 top-0 bottom-0 w-8 pointer-events-none hidden md:block"
              style={{ background: 'linear-gradient(to left, rgba(0,0,0,0.3), transparent)' }}
            />
          </div>

          {/* Right page — details */}
          <div
            className="md:w-3/5 flex flex-col"
            style={{
              background: '#f5f0e8',
              backgroundImage: 'radial-gradient(rgba(0,0,0,0.04) 15%, transparent 16%)',
              backgroundSize: '8px 8px',
            }}
          >
            <div className="flex-1 p-6 md:p-8 overflow-y-auto max-h-[60vh] md:max-h-none">
              <h3 className="font-['Bebas_Neue'] text-2xl tracking-widest text-[#161d16] mb-4 border-b-2 border-[#161d16] pb-2">
                The Story
              </h3>
              <p className="font-['DM_Sans'] text-[15px] leading-relaxed text-[#2a322b] mb-6">
                {project.overview}
              </p>

              {project.features.length > 0 && (
                <>
                  <h3 className="font-['Bebas_Neue'] text-xl tracking-widest text-[#161d16] mb-3">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2 mb-6">
                    {project.features.map((feature, i) => (
                      <li
                        key={i}
                        className="font-['DM_Sans'] text-sm text-[#2a322b] flex items-start gap-2"
                      >
                        <span className="text-[#E23636] font-bold mt-0.5 flex-shrink-0">▸</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <h3 className="font-['Bebas_Neue'] text-xl tracking-widest text-[#161d16] mb-3">
                Spider Tech
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 border-2 border-[#161d16] bg-white text-[#161d16]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer links */}
            <div className="p-6 md:p-8 border-t-2 border-[#161d16]/10 flex flex-wrap gap-3 bg-[#ede8df]">
              {project.links.github && project.links.github !== '#' ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 font-['Bebas_Neue'] text-sm tracking-widest border-2 border-[#161d16] text-[#161d16] hover:bg-[#161d16] hover:text-white transition-colors"
                >
                  <Code2 size={16} />
                  View Source
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 px-5 py-2.5 font-['Bebas_Neue'] text-sm tracking-widest border-2 border-[#161d16]/20 text-[#161d16]/35 cursor-not-allowed bg-black/5"
                  title="Source code is private or in development"
                >
                  <Code2 size={16} />
                  Source Code (Coming Soon)
                </span>
              )}
              {project.links.secondaryGithub && project.links.secondaryGithub.url !== '#' && (
                <a
                  href={project.links.secondaryGithub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 font-['Bebas_Neue'] text-sm tracking-widest border-2 border-[#161d16] text-[#161d16] hover:bg-[#161d16] hover:text-white transition-colors"
                >
                  <Code2 size={16} />
                  {project.links.secondaryGithub.label}
                </a>
              )}
              {project.links.live && project.links.live !== '#' && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 font-['Bebas_Neue'] text-sm tracking-widest bg-[#E23636] text-white border-2 border-[#E23636] hover:bg-[#c01020] transition-colors"
                >
                  <ExternalLink size={16} />
                  Launch Protocol
                </a>
              )}
              {project.platform && project.platform !== 'web' && (
                <span
                  className="inline-flex items-center gap-2 px-5 py-2.5 font-['Bebas_Neue'] text-sm tracking-widest border-2 border-[#161d16] text-[#161d16] bg-white select-none"
                >
                  {project.platform === 'android' && '📱 Android App'}
                  {project.platform === 'react-native' && '📱 React Native'}
                  {project.platform === 'flutter' && '🦋 Flutter App'}
                  {project.platform === 'android-web' && '📱 Android & Web'}
                  {project.platform === 'linux' && '🐧 Linux Utility'}
                  {project.platform === 'extension' && '🧩 Chrome Extension'}
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
