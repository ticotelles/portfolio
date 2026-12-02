import { motion, useReducedMotion } from 'framer-motion';

interface Dot {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
}

// Posições determinísticas (sem Math.random) para evitar diferenças entre renders.
const DOTS: readonly Dot[] = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 7) % 100,
  size: 2 + (i % 3),
  delay: (i % 5) * 0.8,
  duration: 5 + (i % 4) * 1.5,
}));

/** Fundo fixo: grid, brilhos radiais e pontos luminosos discretos. */
export function Background() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      <div className="bg-tech-grid absolute inset-0" />
      <div className="absolute -left-40 -top-40 size-[640px] rounded-full bg-[radial-gradient(circle,rgb(196_242_90/0.07),transparent_65%)]" />
      <div className="absolute -right-40 top-1/3 size-[560px] rounded-full bg-[radial-gradient(circle,rgb(106_168_255/0.06),transparent_65%)]" />

      {DOTS.map((dot) => (
        <motion.span
          key={dot.id}
          className="absolute rounded-full bg-accent"
          style={{ left: `${dot.left}%`, top: `${dot.top}%`, width: dot.size, height: dot.size }}
          initial={{ opacity: 0.25 }}
          animate={reduce ? undefined : { opacity: [0.1, 0.7, 0.1] }}
          transition={{ duration: dot.duration, delay: dot.delay, ease: 'easeInOut', repeat: Infinity }}
        />
      ))}
    </div>
  );
}
