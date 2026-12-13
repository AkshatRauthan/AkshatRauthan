import { motion } from 'framer-motion';

interface OriginStoryCardProps {
  exp: {
    id: string;
    issue: string;
    company: string;
    period: string;
    description: string;
    impact: string;
    color: string;
  };
  idx: number;
}

export const OriginStoryCard = ({ exp, idx }: OriginStoryCardProps) => {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: idx * 0.1 }}
      viewport={{ once: true }}
      className={`ink-border bg-white p-6 sm:p-8 shadow-hard-navy relative overflow-hidden group hover:-translate-y-2 transition-transform ${idx === 1 ? 'md:translate-y-12 shadow-hard' : ''}`}
    >
      <div 
        className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 border-l-4 border-b-4 border-on-background flex items-center justify-center z-10" 
        style={{ backgroundColor: exp.color.startsWith('#') ? exp.color : `var(--color-${exp.color})` }}
      >
        <span className="font-display text-2xl sm:text-4xl font-black text-white">{exp.id}</span>
      </div>
      <div className="halftone absolute inset-0 pointer-events-none opacity-10" />
      <h3 className="font-display text-xl sm:text-2xl text-primary font-black uppercase mb-1 pr-12 sm:pr-16">{exp.issue}</h3>
      <p className="font-mono text-xs text-secondary mb-4 italic font-bold pr-12 sm:pr-16">
        {exp.company} | {exp.period}
      </p>
      <p className="font-sans text-on-surface-variant mb-6 text-sm leading-relaxed text-gray-700">
        {exp.description}
      </p>
      <div className="border-t-4 border-dotted border-on-surface-variant pt-4">
        <span className="font-mono text-xs font-black uppercase tracking-wider text-primary">{exp.impact}</span>
      </div>
    </motion.div>
  );
};
