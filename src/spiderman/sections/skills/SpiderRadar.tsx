import { motion } from 'framer-motion';

interface WebHangingSkill {
  label: string;
  anchorX: number;
  anchorY: number;
  threadLen: number;
  color: string;
  rotate: number;
  duration: number;
  delay: number;
}

const HANGING_SKILLS: WebHangingSkill[] = [
  {
    label: 'Backend Development',
    anchorX: 106,
    anchorY: 42,
    threadLen: 28,
    color: '#E23636',
    rotate: -4,
    duration: 4.0,
    delay: 0,
  },
  {
    label: 'Systems Programming',
    anchorX: 378,
    anchorY: 88,
    threadLen: 48,
    color: '#4ADE80',
    rotate: 4,
    duration: 4.5,
    delay: 0.4,
  },
  {
    label: 'Full Stack Development',
    anchorX: 100,
    anchorY: 185,
    threadLen: 44,
    color: '#00B7FF',
    rotate: -3,
    duration: 3.8,
    delay: 0.8,
  },
  {
    label: 'AI / ML',
    anchorX: 382,
    anchorY: 185,
    threadLen: 40,
    color: '#FFE600',
    rotate: 5,
    duration: 4.2,
    delay: 1.1,
  },
  {
    label: 'Mobile Development',
    anchorX: 240,
    anchorY: 280,
    threadLen: 40,
    color: '#A855F7',
    rotate: -2,
    duration: 3.6,
    delay: 0.6,
  },
];

const CX = 240;
const CY = 185;
const SPOKES = 14;
const SPOKE_RADII = [178, 192, 168, 186, 174, 195, 170, 184, 176, 190, 166, 188, 172, 185];
const RINGS = [0.16, 0.3, 0.45, 0.61, 0.78, 0.94];

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CX + Math.cos(rad) * radius,
    y: CY + Math.sin(rad) * radius,
  };
}

function buildOrganicRingPath(radiusRatio: number): string {
  const parts: string[] = [];

  for (let i = 0; i < SPOKES; i++) {
    const nextIdx = (i + 1) % SPOKES;
    const a1 = -90 + (360 / SPOKES) * i;
    const a2 = -90 + (360 / SPOKES) * nextIdx;
    const aMid = -90 + (360 / SPOKES) * (i + 0.5);

    const r1 = SPOKE_RADII[i] * radiusRatio;
    const r2 = SPOKE_RADII[nextIdx] * radiusRatio;
    const rMid = ((r1 + r2) / 2) * 0.85; // natural inward silk sag

    const p1 = polar(a1, r1);
    const p2 = polar(a2, r2);
    const pMid = polar(aMid, rMid);

    if (i === 0) {
      parts.push(`M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`);
    }
    parts.push(`Q ${pMid.x.toFixed(1)} ${pMid.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`);
  }

  return parts.join(' ') + ' Z';
}

function ComicSpider({ accent, scale = 1, upsideDown = false }: { accent: string; scale?: number; upsideDown?: boolean }) {
  return (
    <g transform={`scale(${scale}) ${upsideDown ? 'rotate(180)' : ''}`}>
      {/* Jointed 8 legs */}
      <g fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Left 4 legs */}
        <path d="M -3 -4 L -10 -11 L -14 -19" />
        <path d="M -4 -1 L -13 -4 L -17 -10" />
        <path d="M -4 2 L -13 4 L -16 11" />
        <path d="M -3 5 L -10 12 L -12 19" />
        {/* Right 4 legs */}
        <path d="M 3 -4 L 10 -11 L 14 -19" />
        <path d="M 4 -1 L 13 -4 L 17 -10" />
        <path d="M 4 2 L 13 4 L 16 11" />
        <path d="M 3 5 L 10 12 L 12 19" />
      </g>
      {/* Abdomen */}
      <ellipse cx="0" cy="4" rx="5.6" ry="7.4" fill="#111" stroke="#fff" strokeWidth="1.3" />
      {/* Hourglass / Spider-emblem */}
      <polygon points="0,0.5 -2.6,3.8 0,7.2 2.6,3.8" fill={accent} />
      {/* Cephalothorax (head) */}
      <circle cx="0" cy="-4.8" r="3.4" fill="#111" stroke="#fff" strokeWidth="1.3" />
      {/* Subtle white comic eyes */}
      <circle cx="-1.3" cy="-6" r="0.8" fill="#fff" />
      <circle cx="1.3" cy="-6" r="0.8" fill="#fff" />
    </g>
  );
}

export function SpiderRadar() {
  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[560px] mx-auto px-2 sm:px-0 select-none pointer-events-auto">
      <svg
        viewBox="0 0 480 390"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <filter id="silkGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer tension anchor threads */}
        <g stroke="rgba(255,255,255,0.22)" strokeWidth="1.4" strokeLinecap="round">
          <line x1={CX} y1={CY} x2={505} y2={-35} />
          <line x1={CX} y1={CY} x2={-25} y2={-25} />
          <line x1={CX} y1={CY} x2={500} y2={395} />
          <line x1={CX} y1={CY} x2={-15} y2={380} />
        </g>

        {/* 14 organic radial silk spokes */}
        <g filter="url(#silkGlow)">
          {SPOKE_RADII.map((r, i) => {
            const angle = -90 + (360 / SPOKES) * i;
            const outer = polar(angle, r + 14);
            return (
              <line
                key={i}
                x1={CX}
                y1={CY}
                x2={outer.x}
                y2={outer.y}
                stroke={i % 2 === 0 ? 'rgba(255,255,255,0.36)' : 'rgba(255,255,255,0.24)'}
                strokeWidth={i % 2 === 0 ? 1.6 : 1.15}
              />
            );
          })}

          {/* 6 organic scalloped capture rings */}
          {RINGS.map((ratio, idx) => (
            <path
              key={ratio}
              d={buildOrganicRingPath(ratio)}
              fill="none"
              stroke={idx === RINGS.length - 1 ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.26)'}
              strokeWidth={idx === RINGS.length - 1 ? 1.8 : 1.2}
            />
          ))}
        </g>

        {/* Center Spider Emblem */}
        <g transform={`translate(${CX}, ${CY})`}>
          <circle r={16} fill="rgba(13, 27, 42, 0.85)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" />
          <ComicSpider accent="#E23636" scale={1.1} />
        </g>

        {/* 4 Suspended Spiders on silk threads (one for each core skill) */}
        {HANGING_SKILLS.map((item) => (
          <motion.g
            key={item.label}
            animate={{ y: [0, 5, 0] }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
          >
            {/* Anchor knot on web */}
            <circle cx={item.anchorX} cy={item.anchorY} r={2.8} fill="#fff" opacity={0.8} />
            {/* Vertical silk thread from web to spider */}
            <line
              x1={item.anchorX}
              y1={item.anchorY}
              x2={item.anchorX}
              y2={item.anchorY + item.threadLen}
              stroke="rgba(255,255,255,0.68)"
              strokeWidth="1.4"
            />
            {/* Hanging upside-down comic spider */}
            <g transform={`translate(${item.anchorX}, ${item.anchorY + item.threadLen + 6})`}>
              <ComicSpider accent={item.color} scale={0.95} upsideDown />
            </g>
            {/* Short silk connector down to the skill tag */}
            <line
              x1={item.anchorX}
              y1={item.anchorY + item.threadLen + 18}
              x2={item.anchorX}
              y2={item.anchorY + item.threadLen + 28}
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1.2"
              strokeDasharray="2 2"
            />
          </motion.g>
        ))}
      </svg>

      {/* 4 Core Skill tags suspended directly beneath each spider */}
      {HANGING_SKILLS.map((item, i) => {
        const leftPct = (item.anchorX / 480) * 100;
        const topPct = ((item.anchorY + item.threadLen + 28) / 390) * 100;

        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0.75, rotate: item.rotate }}
            whileInView={{ opacity: 1, scale: 1, rotate: item.rotate }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, type: 'spring', stiffness: 220, damping: 16 }}
            whileHover={{ scale: 1.12, rotate: 0, zIndex: 20 }}
            className="text-[9.5px] sm:text-[11.5px] lg:text-[12.5px] px-2 sm:px-2.5 lg:px-3 py-0.5 sm:py-1 lg:py-1.5"
            style={{
              position: 'absolute',
              left: `${leftPct}%`,
              top: `${topPct}%`,
              x: '-50%',
              y: '0%',
              background: '#fff',
              color: '#111',
              border: '2.5px solid #111',
              borderRadius: '4px',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 800,
              boxShadow: `4px 4px 0 ${item.color}`,
              whiteSpace: 'nowrap',
              cursor: 'default',
            }}
          >
            {item.label}
          </motion.div>
        );
      })}
    </div>
  );
}
