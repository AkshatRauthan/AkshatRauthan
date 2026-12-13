import { motion } from 'framer-motion';
import { ComicBookCover } from './ComicBookCover';
import type { ComicProject } from './types';

interface ScatteredBooksTableProps {
  projects: ComicProject[];
  onBookClick: (index: number) => void;
}

const REST_ANGLES = [-3.2, 2.4, -1.8, 3.0, -2.5, 1.9, -2.8, 2.2];

/** Quadratic Bezier Y value at parameter t in [0, 1] for P0=(0,8), P1=(500,sagHeight), P2=(1000,8). */
function getStringDropPx(t: number, sagHeight = 40): number {
  const y0 = 8;
  const y1 = sagHeight;
  const y2 = 8;
  return (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * y1 + t * t * y2;
}

interface StringRowProps {
  items: Array<{ project: ComicProject; originalIndex: number }>;
  onBookClick: (index: number) => void;
  bookSize: 'sm' | 'md' | 'lg';
  sagHeight?: number;
}

function StringRow({
  items,
  onBookClick,
  bookSize,
  sagHeight = 40,
}: StringRowProps) {
  const count = items.length;

  return (
    <div className="relative w-full">
      {/* Sagging bookstore twine / cord */}
      <div className="relative w-full h-[52px] pointer-events-none select-none">
        {/* Left & right anchor pins */}
        <div
          className="absolute left-0 top-[4px] w-2.5 h-2.5 rounded-full z-10"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #e6c999, #6b4c28)',
            boxShadow: '0 2px 6px rgba(0,0,0,0.8)',
          }}
        />
        <div
          className="absolute right-0 top-[4px] w-2.5 h-2.5 rounded-full z-10"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #e6c999, #6b4c28)',
            boxShadow: '0 2px 6px rgba(0,0,0,0.8)',
          }}
        />

        <svg
          viewBox="0 0 1000 52"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
        >
          {/* Cord drop shadow */}
          <path
            d={`M 0 11 Q 500 ${sagHeight + 3} 1000 11`}
            fill="none"
            stroke="rgba(0,0,0,0.65)"
            strokeWidth="4"
          />
          {/* Main braided twine */}
          <path
            d={`M 0 8 Q 500 ${sagHeight} 1000 8`}
            fill="none"
            stroke="#c8a46e"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Subtle twine highlight */}
          <path
            d={`M 0 7.2 Q 500 ${sagHeight - 0.8} 1000 7.2`}
            fill="none"
            stroke="rgba(255,238,204,0.45)"
            strokeWidth="0.9"
            strokeDasharray="6 4"
          />
        </svg>
      </div>

      {/* Hanging books clipped along the string */}
      <div className="relative flex items-start justify-evenly gap-3 sm:gap-5 px-3 sm:px-6 -mt-[44px]">
        {items.map(({ project, originalIndex }, idx) => {
          const t = (idx + 0.5) / count;
          const dropY = getStringDropPx(t, sagHeight);
          const baseRotate = REST_ANGLES[originalIndex % REST_ANGLES.length];

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: -18, rotate: baseRotate - 5 }}
              animate={{
                opacity: 1,
                y: 0,
                rotate: [baseRotate - 1.1, baseRotate + 1.1, baseRotate - 1.1],
              }}
              transition={{
                opacity: { duration: 0.35, delay: originalIndex * 0.06 },
                y: { type: 'spring', stiffness: 180, damping: 16, delay: originalIndex * 0.06 },
                rotate: {
                  duration: 4.5 + (originalIndex % 3) * 0.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: originalIndex * 0.25,
                },
              }}
              whileHover={{
                scale: 1.08,
                rotate: 0,
                zIndex: 50,
                transition: { type: 'spring', stiffness: 260, damping: 18 },
              }}
              className="relative flex flex-col items-center"
              style={{
                marginTop: `${Math.round(dropY - 8)}px`,
                transformOrigin: 'top center',
                zIndex: 10 + idx,
                willChange: 'transform',
                backfaceVisibility: 'hidden',
              }}
            >
              {/* Wooden / brass clothespin gripping the string & book */}
              <div className="relative z-20 flex flex-col items-center pointer-events-none -mb-[6px]">
                <div
                  className="w-[10px] h-[11px] rounded-t-[2px]"
                  style={{
                    background: 'linear-gradient(90deg, #b88a52 0%, #dfc08c 45%, #8f6534 100%)',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.6)',
                    border: '1px solid rgba(40,25,10,0.65)',
                    borderBottom: 'none',
                  }}
                />
                <div
                  className="w-[13px] h-[4px] rounded-[1px]"
                  style={{
                    background: 'linear-gradient(90deg, #555 0%, #ccc 50%, #444 100%)',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.7)',
                  }}
                />
                <div
                  className="w-[11px] h-[12px] rounded-b-[2px]"
                  style={{
                    background: 'linear-gradient(90deg, #a67a44 0%, #d4b079 50%, #7d5628 100%)',
                    boxShadow: '0 3px 6px rgba(0,0,0,0.65)',
                    border: '1px solid rgba(40,25,10,0.7)',
                    borderTop: 'none',
                  }}
                />
              </div>

              <ComicBookCover
                project={project}
                size={bookSize}
                onClick={() => onBookClick(originalIndex)}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function ScatteredBooksTable({ projects, onBookClick }: ScatteredBooksTableProps) {
  const indexed = projects.map((project, originalIndex) => ({ project, originalIndex }));

  // Desktop (lg+): max 4 cards on a single string
  const desktopRows: Array<Array<{ project: ComicProject; originalIndex: number }>> = [];
  for (let i = 0; i < indexed.length; i += 4) {
    desktopRows.push(indexed.slice(i, i + 4));
  }

  // Tablet (sm..lg): max 3 cards per string
  const compactRows: Array<Array<{ project: ComicProject; originalIndex: number }>> = [];
  for (let i = 0; i < indexed.length; i += 3) {
    compactRows.push(indexed.slice(i, i + 3));
  }

  // Mobile (< sm): max 2 cards per string so cards stay wide and legible
  const mobileRows: Array<Array<{ project: ComicProject; originalIndex: number }>> = [];
  for (let i = 0; i < indexed.length; i += 2) {
    mobileRows.push(indexed.slice(i, i + 2));
  }

  return (
    <div className="relative z-[8] w-full lg:w-[62%] flex flex-col justify-center px-3 sm:px-6 lg:pl-2 lg:pr-[4%] pb-12 pt-2 lg:py-10">
      {/* Desktop (lg+): max 4 per string with responsive md cards */}
      <div className="hidden lg:flex flex-col justify-center gap-7 w-full">
        {desktopRows.map((row, rowIndex) => (
          <StringRow
            key={rowIndex}
            items={row}
            onBookClick={onBookClick}
            bookSize="md"
            sagHeight={38}
          />
        ))}
      </div>

      {/* Tablet (sm..lg): max 3 per string with md cards */}
      <div className="hidden sm:flex lg:hidden flex-col justify-center gap-6 w-full">
        {compactRows.map((row, rowIndex) => (
          <StringRow
            key={rowIndex}
            items={row}
            onBookClick={onBookClick}
            bookSize="md"
            sagHeight={34}
          />
        ))}
      </div>

      {/* Mobile (< sm): max 2 per string with comfortable sm-sized cards */}
      <div className="sm:hidden flex flex-col gap-5 w-full">
        {mobileRows.map((row, rowIndex) => (
          <StringRow
            key={rowIndex}
            items={row}
            onBookClick={onBookClick}
            bookSize="sm"
            sagHeight={28}
          />
        ))}
      </div>

      {/* Hint */}
      <div className="mt-6 text-center pointer-events-none">
        <span
          className="font-['Bebas_Neue'] text-[11px] tracking-[0.35em] uppercase"
          style={{ color: 'rgba(255,255,255,0.4)', textShadow: '0 1px 6px rgba(0,0,0,0.8)' }}
        >
          Pick a comic off the line to explore
        </span>
      </div>
    </div>
  );
}
