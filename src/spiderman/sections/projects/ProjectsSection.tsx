import { AnimatePresence } from 'framer-motion';
import { useMemo, useState } from 'react';
import projectDetails from '../../../project_details.json';
import { OpenComicBook } from './OpenComicBook';
import { ProjectCarouselOverlay } from './ProjectCarouselOverlay';
import { ScatteredBooksTable } from './ScatteredBooksTable';
import { COMIC_COLORS, COVER_IMAGES, SAGA_STICKERS, type ComicProject } from './types';

type ViewMode = 'table' | 'carousel' | 'book';
export type ProjectCategory = 'fullstack' | 'aiml' | 'linux' | 'mobile';

interface ProjectsSectionProps {
  activeTab: ProjectCategory;
  onTabChange: (tab: ProjectCategory) => void;
}

const CATEGORY_META: Record<
  ProjectCategory,
  { label: string; headingTop: string; headingBottom: string; description: string; activeBg: string; activeColor: string; shadow: string }
> = {
  fullstack: {
    label: 'Full Stack',
    headingTop: 'Full',
    headingBottom: 'Stack',
    description: 'Web platforms, real-time messaging apps, and scalable full-stack architectures.',
    activeBg: '#00B7FF',
    activeColor: '#000',
    shadow: '0 4px 14px rgba(0,183,255,0.45)',
  },
  aiml: {
    label: 'AI/ML',
    headingTop: 'AI /',
    headingBottom: 'ML',
    description: 'On-device intelligence, RAG pipelines, GenAI, and computer vision experiments.',
    activeBg: '#FFE600',
    activeColor: '#000',
    shadow: '0 4px 14px rgba(255,230,0,0.35)',
  },
  linux: {
    label: 'Linux Utilities',
    headingTop: 'Linux',
    headingBottom: 'Utilities',
    description: 'System tools, offline file converters, and lightweight productivity utilities.',
    activeBg: '#4ADE80',
    activeColor: '#000',
    shadow: '0 4px 14px rgba(74,222,128,0.35)',
  },
  mobile: {
    label: 'Mobile Dev',
    headingTop: 'Mobile',
    headingBottom: 'Dev',
    description: 'Cross-platform Flutter apps, offline P2P transfers, and native mobile experiences.',
    activeBg: '#A855F7',
    activeColor: '#fff',
    shadow: '0 4px 14px rgba(168,85,247,0.4)',
  },
};

function classifyProject(project: ComicProject): ProjectCategory {
  const haystack = [
    project.title,
    project.tagline,
    project.overview,
    project.category ?? '',
    ...project.technologies,
  ]
    .join(' ')
    .toLowerCase();

  if (/\b(ai|ml|machine learning|genai|gemini|rag|opencv|vision|llm|neural)\b/.test(haystack)) {
    return 'aiml';
  }
  if (/\b(linux|cli|shell|bash|utility|converter|file-flip|dot list)\b/.test(haystack)) {
    return 'linux';
  }
  if (/\b(flutter|dart|android|ios|react native|mobile)\b/.test(haystack)) {
    return 'mobile';
  }
  return 'fullstack';
}


function matchesCategory(project: ComicProject, category: ProjectCategory): boolean {
  if (project.categories && project.categories.length > 0) {
    return project.categories.includes(category);
  }
  return classifyProject(project) === category;
}

function buildSagaProjects(): ComicProject[] {
  return (projectDetails as Array<{
    id: string;
    title: string;
    tagline: string;
    overview: string;
    features: string[];
    technologies: string[];
    links: { github: string; secondaryGithub?: { label: string; url: string }; live?: string | null };
    categories?: string[];
    platform?: string;
  }>).map((p, i) => {
    const palette = COMIC_COLORS[i % COMIC_COLORS.length];
    return {
      id: p.id,
      issue: p.id,
      title: p.title,
      tagline: p.tagline,
      overview: p.overview,
      features: p.features,
      technologies: p.technologies,
      links: p.links,
      color: palette.color,
      accentColor: palette.accent,
      coverImage: SAGA_STICKERS[p.title] || COVER_IMAGES[i % COVER_IMAGES.length],
      categories: p.categories,
      platform: p.platform,
    };
  });
}

export function ProjectsSection({ activeTab, onTabChange }: ProjectsSectionProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = useMemo(() => {
    return buildSagaProjects().filter((project) => matchesCategory(project, activeTab));
  }, [activeTab]);

  const handleBookClick = (index: number) => {
    setCurrentIndex(index);
    setViewMode('carousel');
  };

  const handleCloseAll = () => {
    setViewMode('table');
  };

  const handleTabSwitch = (tab: ProjectCategory) => {
    onTabChange(tab);
    setViewMode('table');
    setCurrentIndex(0);
  };

  const activeMeta = CATEGORY_META[activeTab];

  return (
    <div className="relative flex-1 min-h-0 w-full flex flex-col">
      {/* Full-section table surface with uniform 5px margin on all sides */}
      <div
        className="relative m-[5px] flex-1 flex flex-col lg:flex-row rounded-[5px] overflow-hidden"
        style={{
          background: `
              radial-gradient(ellipse at 50% 40%, rgba(60,40,25,0.55) 0%, transparent 65%),
              linear-gradient(160deg, #1a1208 0%, #0d0a06 45%, #151010 100%)
            `,
          boxShadow: 'inset 0 0 100px rgba(0,0,0,0.85), 0 4px 30px rgba(0,0,0,0.5)',
          border: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        {/* Wood grain */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `
                repeating-linear-gradient(87deg, transparent, transparent 40px, rgba(139,90,43,0.08) 40px, rgba(139,90,43,0.08) 41px),
                repeating-linear-gradient(93deg, transparent, transparent 60px, rgba(80,50,20,0.06) 60px, rgba(80,50,20,0.06) 61px)
              `,
          }}
        />

        {/* Issue #04 watermark */}
        <div
          className="absolute right-[-3%] top-1/2 -translate-y-1/2 pointer-events-none select-none whitespace-nowrap z-[1]"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(80px, 18vw, 220px)',
            color: 'rgba(255,255,255,0.06)',
            letterSpacing: '-0.02em',
          }}
        >
          Issue #04
        </div>

        {/* Faded Spider-Man Noir backdrop */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 left-0 w-[46%] pointer-events-none select-none z-[2] overflow-hidden"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse at 34% 58%, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0.5) 55%, transparent 84%)',
            maskImage:
              'radial-gradient(ellipse at 34% 58%, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0.5) 55%, transparent 84%)',
          }}
        >
          <img
            src="/stickers/spider-noir.jpg"
            alt=""
            className="w-full h-full object-cover object-top"
            style={{
              opacity: 0.2,
              filter: 'grayscale(100%) contrast(1.25) brightness(0.75)',
            }}
            loading="lazy"
            draggable={false}
          />
        </div>

        {/* Left gradient for text legibility */}
        <div
          className="absolute inset-y-0 left-0 w-full md:w-1/2 pointer-events-none z-[5]"
          style={{
            background: 'linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 65%, transparent 100%)',
          }}
        />

        {/* Left column — vertically centered header & category tabs */}
        <div className="relative z-20 w-full lg:w-[38%] flex flex-col justify-center px-5 sm:px-8 lg:pl-[6%] lg:pr-4 pt-20 pb-6 lg:py-12 flex-shrink-0">
          <span
            className="inline-block font-['Bebas_Neue'] text-[11px] md:text-xs tracking-[0.45em] text-[#00B7FF] mb-3"
            style={{ textShadow: '0 0 20px rgba(0,183,255,0.5)' }}
          >
            VOL. 01 · ISSUE #04
          </span>

          <h2
            className="font-['Bebas_Neue'] leading-[0.88] tracking-tight uppercase mb-3"
            style={{
              fontSize: 'clamp(52px, 8.5vw, 120px)',
              color: '#FFFFFF',
              textShadow: '0 4px 30px rgba(0,0,0,0.9), 0 2px 4px rgba(0,0,0,1)',
            }}
          >
            {activeMeta.headingTop}<br />
            {activeMeta.headingBottom}
          </h2>

          <p
            className="font-['DM_Sans'] text-[15px] md:text-base leading-relaxed max-w-md mb-5"
            style={{
              color: 'rgba(255,255,255,0.92)',
              textShadow: '0 1px 8px rgba(0,0,0,0.8)',
            }}
          >
            {activeMeta.description}
          </p>

          <div
            className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-lg self-start pointer-events-auto max-w-full overflow-x-auto"
            style={{
              background: 'rgba(0,0,0,0.78)',
              border: '1px solid rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 6px 20px rgba(0,0,0,0.45)',
            }}
          >
            {(['fullstack', 'aiml', 'linux', 'mobile'] as ProjectCategory[]).map((cat) => {
              const meta = CATEGORY_META[cat];
              const isActive = activeTab === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleTabSwitch(cat)}
                  className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-md font-['Bebas_Neue'] text-[12px] sm:text-[13px] tracking-[0.08em] whitespace-nowrap transition-all duration-200 cursor-pointer hover:bg-white/10"
                  style={{
                    background: isActive ? meta.activeBg : undefined,
                    color: isActive ? meta.activeColor : 'rgba(255,255,255,0.78)',
                    boxShadow: isActive ? meta.shadow : 'none',
                  }}
                >
                  {meta.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column — hanging books on strings (rows of 3, clear of left header) */}
        <ScatteredBooksTable projects={projects} onBookClick={handleBookClick} />
      </div>

      <AnimatePresence>
        {viewMode === 'carousel' && (
          <ProjectCarouselOverlay
            key="carousel"
            projects={projects}
            currentIndex={currentIndex}
            onIndexChange={setCurrentIndex}
            onClose={handleCloseAll}
            onOpenBook={() => setViewMode('book')}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {viewMode === 'book' && (
          <OpenComicBook
            key="book"
            project={projects[currentIndex]}
            onBack={() => setViewMode('carousel')}
            onClose={handleCloseAll}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
