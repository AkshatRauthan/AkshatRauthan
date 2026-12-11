export interface ComicProject {
  id: string;
  issue: string;
  title: string;
  tagline: string;
  overview: string;
  features: string[];
  technologies: string[];
  links: {
    github: string;
    secondaryGithub?: { label: string; url: string };
    live?: string | null;
  };
  color: string;
  accentColor: string;
  coverImage: string;
  status?: string;
  category?: string;
  categories?: string[];
  platform?: string;
}

export interface ScatterPosition {
  top: number;
  left: number;
  rotate: number;
  zIndex: number;
}

export const SCATTER_POSITIONS: ScatterPosition[] = [
  { top: 16, left: 48, rotate: -10, zIndex: 2 },
  { top: 20, left: 74, rotate: 14, zIndex: 4 },
  { top: 40, left: 58, rotate: 8, zIndex: 6 },
  { top: 62, left: 6, rotate: -14, zIndex: 3 },
  { top: 64, left: 28, rotate: 10, zIndex: 5 },
  { top: 62, left: 50, rotate: -12, zIndex: 7 },
  { top: 58, left: 74, rotate: 16, zIndex: 4 },
  { top: 78, left: 16, rotate: 12, zIndex: 2 },
  { top: 76, left: 40, rotate: -8, zIndex: 3 },
  { top: 74, left: 64, rotate: 15, zIndex: 5 },
  { top: 28, left: 62, rotate: -16, zIndex: 4 },
  { top: 48, left: 78, rotate: -6, zIndex: 6 },
  { top: 70, left: 82, rotate: 18, zIndex: 3 },
  { top: 80, left: 52, rotate: -14, zIndex: 4 },
  { top: 34, left: 46, rotate: 11, zIndex: 2 },
  { top: 68, left: 4, rotate: -18, zIndex: 5 },
  { top: 54, left: 44, rotate: 9, zIndex: 6 },
  { top: 78, left: 76, rotate: -9, zIndex: 3 },
];

export const COMIC_COLORS = [
  { color: '#E23636', accent: '#ffdf9b' },
  { color: '#050505', accent: '#00B7FF' },
  { color: '#FFE600', accent: '#E23636' },
  { color: '#1F8A4C', accent: '#FFE600' },
  { color: '#8E2DE2', accent: '#00B7FF' },
  { color: '#485f84', accent: '#bbd3fd' },
  { color: '#b7102a', accent: '#ffdf9b' },
  { color: '#755700', accent: '#ffdf9b' },
];

export const COVER_IMAGES = [
  '/stickers/sticker_01.webp',
  '/stickers/sticker_02.webp',
  '/stickers/sticker_03.webp',
  '/stickers/sticker_04.webp',
  '/stickers/sticker_05.webp',
  '/stickers/sticker_06.webp',
  '/stickers/sticker_07.webp',
  '/stickers/sticker_08.webp',
];

export const SAGA_STICKERS: Record<string, string> = {};


