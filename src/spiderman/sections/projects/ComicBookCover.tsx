import { motion } from 'framer-motion';
import type { ComicProject } from './types';

interface ComicBookCoverProps {
  project: ComicProject;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  interactive?: boolean;
}

const SIZE_MAP = {
  sm: { width: 'clamp(132px, 34vw, 156px)', height: 'clamp(212px, 54vw, 246px)' },
  md: { width: 'clamp(144px, 13vw, 182px)', height: 'clamp(226px, 20vw, 276px)' },
  lg: { width: 'var(--book-lg-width, 220px)', height: 'var(--book-lg-height, 330px)' },
};

export function ComicBookCover({
  project,
  size = 'md',
  onClick,
  className = '',
  interactive = true,
}: ComicBookCoverProps) {
  const dims = SIZE_MAP[size];
  const textDark = project.color === '#FFE600';

  return (
    <motion.div
      onClick={onClick}
      whileHover={interactive ? { scale: 1.06, zIndex: 50 } : undefined}
      whileTap={interactive ? { scale: 0.97 } : undefined}
      className={`relative select-none sp-comic-cover ${interactive ? 'cursor-pointer' : ''} ${className}`}
      style={{ width: dims.width, height: dims.height }}
    >
      <style>{`
        .sp-comic-cover {
          --book-lg-width: 220px;
          --book-lg-height: 330px;
          --book-lg-title-size: 22px;
          --book-lg-tagline-size: 11px;
        }
        @media (max-width: 700px) {
          .sp-comic-cover {
            --book-lg-width: 130px;
            --book-lg-height: 195px;
            --book-lg-title-size: 13px;
            --book-lg-tagline-size: 8px;
          }
        }
      `}</style>
      {/* Plastic sleeve */}
      <div
        className="absolute -inset-1 rounded-sm pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.08) 100%)',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        }}
      />

      {/* Book body */}
      <div
        className="relative w-full h-full overflow-hidden rounded-sm"
        style={{
          backgroundColor: project.color,
          boxShadow: `6px 6px 0 ${project.accentColor}, 0 8px 30px rgba(0,0,0,0.6)`,
          border: '3px solid #161d16',
        }}
      >
        {/* Spine */}
        <div
          className="absolute left-0 top-0 bottom-0 w-[6px] z-10"
          style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.4), rgba(0,0,0,0.1))' }}
        />

        {/* Cover art area */}
        <div className="relative h-[46%] overflow-hidden border-b-[3px] border-[#161d16]">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover"
            loading="lazy"
            draggable={false}
          />
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(0,0,0,0.15) 15%, transparent 16%)',
              backgroundSize: '6px 6px',
            }}
          />
          <div className="absolute top-2 left-2 right-2 flex justify-between items-start">
            <span
              className="font-['Bebas_Neue'] text-[8px] tracking-widest px-1.5 py-0.5 border border-white/30 bg-black/40 text-white"
              style={{ fontSize: size === 'sm' ? 7 : 9 }}
            >
              MARVEL
            </span>
            <span
              className="font-['Bebas_Neue'] tracking-wider px-1 py-0.5 bg-white/90 text-black"
              style={{ fontSize: size === 'sm' ? 7 : 9 }}
            >
              {project.issue.replace('Issue ', '#')}
            </span>
          </div>
        </div>

        {/* Title block */}
        <div className="p-2 sm:p-2.5 flex flex-col justify-between h-[54%]">
          <div className="min-h-0">
            <h3
              className="font-['Bebas_Neue'] leading-[1.02] uppercase tracking-wide line-clamp-2"
              style={{
                fontSize: size === 'sm' ? 15 : size === 'md' ? 'clamp(16px, 1.55vw, 21px)' : 'var(--book-lg-title-size, 23px)',
                color: textDark ? '#161d16' : '#fff',
                textShadow: textDark ? 'none' : '2px 2px 0 rgba(0,0,0,0.35)',
              }}
            >
              {project.title}
            </h3>
            <p
              className="mt-1 line-clamp-2 font-['DM_Sans'] font-medium leading-snug"
              style={{
                fontSize: size === 'sm' ? 10 : size === 'md' ? 'clamp(10.5px, 0.9vw, 11.5px)' : 'var(--book-lg-tagline-size, 12px)',
                color: textDark ? '#161d16' : 'rgba(255,255,255,0.95)',
              }}
            >
              {project.tagline}
            </p>
          </div>
          <div className="flex items-center justify-between gap-1 mt-1 flex-shrink-0">
            <span
              className="font-mono font-bold uppercase tracking-wider truncate"
              style={{
                fontSize: size === 'sm' ? 8.5 : 9.5,
                color: textDark ? 'rgba(22,29,22,0.88)' : 'rgba(255,255,255,0.9)',
              }}
            >
              {project.technologies.slice(0, 2).join(' · ')}
            </span>
            <div className="flex items-center gap-1 flex-shrink-0">
                {project.links.live && project.links.live !== '#' && (
                  <span
                    className="font-['Bebas_Neue'] tracking-wider border px-1.5"
                    style={{
                      fontSize: 9,
                      color: textDark ? '#161d16' : '#fff',
                      borderColor: textDark ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.5)',
                    }}
                  >
                    READ
                  </span>
                )}
                {project.platform && project.platform !== 'web' && (
                  <span
                    className="font-['Bebas_Neue'] tracking-wider border px-1.5 whitespace-nowrap"
                    style={{
                      fontSize: 9,
                      color: textDark ? '#161d16' : '#fff',
                      borderColor: textDark ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.5)',
                      backgroundColor: textDark ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.12)',
                    }}
                  >
                    {project.platform === 'android' && '📱 Android'}
                    {project.platform === 'react-native' && '📱 React Native'}
                    {project.platform === 'flutter' && '🦋 Flutter'}
                    {project.platform === 'android-web' && '📱 Android & Web'}
                    {project.platform === 'linux' && '🐧 Linux'}
                    {project.platform === 'extension' && '🧩 Extension'}
                  </span>
                )}
              </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
