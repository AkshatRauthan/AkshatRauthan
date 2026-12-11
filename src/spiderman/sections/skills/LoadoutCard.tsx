import { useState, type CSSProperties } from 'react';
import { motion } from 'framer-motion';

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ArsenalLoadout {
  codename: string;
  subtitle: string;
  issue: string;
  accent: string;
  flavor: string;
  gadgets?: string[];
  groups?: SkillGroup[];
  span: 'wide' | 'narrow' | 'full';
}

function GadgetPill({ label, accent }: { label: string; accent: string }) {
  const [hov, setHov] = useState(false);
  return (
    <span
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'inline-block',
        fontSize: '11px',
        fontWeight: 700,
        fontFamily: 'inherit',
        color: hov ? '#fff' : '#111',
        background: hov ? accent : '#f0f0f0',
        border: '2px solid #111',
        borderRadius: '3px',
        padding: '4px 10px',
        boxShadow: hov ? '3px 3px 0 #111' : '2px 2px 0 #111',
        transform: hov ? 'translate(-1px,-1px)' : 'none',
        transition: 'all 0.12s ease',
        cursor: 'default',
        letterSpacing: '0.2px',
      }}
    >
      {label}
    </span>
  );
}

interface LoadoutCardProps {
  loadout: ArsenalLoadout;
  idx: number;
}

export function LoadoutCard({ loadout, idx }: LoadoutCardProps) {
  const [hov, setHov] = useState(false);
  const headerText = loadout.accent === '#FFE600' ? '#111' : '#fff';
  const gridCol = loadout.span === 'full' ? '1 / -1' : 'auto';

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: idx * 0.08, duration: 0.45 }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        gridColumn: gridCol,
        position: 'relative',
        background: '#fff',
        border: '3px solid #111',
        borderRadius: '4px',
        boxShadow: hov ? '7px 7px 0 #111' : '5px 5px 0 #111',
        transform: hov ? 'translate(-2px,-2px)' : 'translate(0,0)',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        overflow: 'hidden',
        '--arsenal-accent': loadout.accent,
      } as CSSProperties}
    >
      {/* Coloured header bar */}
      <div style={{
        background: loadout.accent,
        borderBottom: '3px solid #111',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        flexWrap: 'wrap',
      }}>
        <span style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: '11px',
          letterSpacing: '3px',
          color: headerText,
          opacity: 0.8,
        }}>
          {loadout.issue}
        </span>
        <span style={{
          fontFamily: "'Bangers', 'Bebas Neue', cursive",
          fontSize: 'clamp(18px, 2.2vw, 24px)',
          letterSpacing: '1px',
          color: headerText,
          textTransform: 'uppercase',
          lineHeight: 1,
          textAlign: 'right',
          flex: 1,
        }}>
          {loadout.codename}
        </span>
      </div>

      {/* White card body */}
      <div style={{ padding: '16px 16px 20px', background: '#fff' }}>
        <p style={{
          fontSize: '13px',
          lineHeight: 1.55,
          color: '#444',
          margin: '0 0 18px',
          fontStyle: 'italic',
        }}>
          {loadout.flavor}
        </p>
        {loadout.groups && loadout.groups.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {loadout.groups.map((group) => (
              <div key={group.label}>
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '12px',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    textAlign: 'center',
                    color: '#111',
                    borderBottom: `2px solid ${loadout.accent === '#FFE600' ? '#d4b800' : loadout.accent}`,
                    paddingBottom: '5px',
                    marginBottom: '10px',
                  }}
                >
                  {group.label}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px' }}>
                  {group.items.map((g) => (
                    <GadgetPill key={g} label={g} accent={loadout.accent} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            {(loadout.gadgets ?? []).map((g) => (
              <GadgetPill key={g} label={g} accent={loadout.accent} />
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
export default LoadoutCard;
