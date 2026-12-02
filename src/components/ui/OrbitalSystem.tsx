import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import arthurPhoto from '@/assets/arthur.webp';
import { orbitRings } from '@/data/orbit';
import { technologyIndex } from '@/data/technologies';
import { TechIcon } from '@/components/ui/TechIcon';
import { cn } from '@/utils/cn';

function polar(radius: number, angle: number): { left: string; top: string } {
  const rad = ((angle - 90) * Math.PI) / 180;
  return {
    left: `${50 + radius * Math.cos(rad)}%`,
    top: `${50 + radius * Math.sin(rad)}%`,
  };
}

interface OrbitalSystemProps {
  className?: string;
}

/**
 * Ecossistema Full Stack em órbita. Anéis giram em velocidades/sentidos diferentes
 * e os badges giram ao contrário para permanecerem na vertical. Só anima quando
 * visível e respeita prefers-reduced-motion. Usa apenas transform/opacity.
 */
export function OrbitalSystem({ className }: OrbitalSystemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '120px' });
  const reduce = useReducedMotion();
  const running = inView && !reduce;

  const names = orbitRings
    .flatMap((ring) => ring.nodes)
    .map((node) => technologyIndex.get(node.techId)?.name)
    .filter((name): name is string => name !== undefined)
    .join(', ');

  return (
    <motion.div
      ref={ref}
      role="img"
      aria-label={`Foto de Arthur Telles cercada pelas tecnologias que ele usa: ${names}`}
      className={cn('relative aspect-square w-full', className)}
      animate={running ? { y: [0, -8, 0] } : undefined}
      transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}
    >
      {/* Halo central discreto */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(196_242_90/0.10),transparent_65%)]"
      />

      {/* Trilhas */}
      {orbitRings.map((ring) => (
        <div
          key={`track-${ring.radius}`}
          aria-hidden="true"
          style={{ width: `${ring.radius * 2}%`, height: `${ring.radius * 2}%` }}
          className={cn(
            'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]',
            ring.dashed && 'border-dashed',
          )}
        />
      ))}

      {/* Núcleo */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-[36%] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.span
          className="absolute -inset-[7%] rounded-full border border-accent/25"
          animate={running ? { opacity: [0.2, 0.9, 0.2], scale: [0.98, 1.04, 0.98] } : undefined}
          transition={{ duration: 4.5, ease: 'easeInOut', repeat: Infinity }}
        />
        <div className="relative size-full overflow-hidden rounded-full border border-accent/40 bg-[radial-gradient(circle_at_50%_30%,#232a37,#0a0d13)] shadow-[0_0_48px_rgb(196_242_90/0.14)]">
          <img
            src={arthurPhoto}
            alt=""
            width={640}
            height={640}
            decoding="async"
            fetchPriority="high"
            className="size-full object-cover"
          />
        </div>
      </div>

      {/* Anéis em rotação */}
      {orbitRings.map((ring) => {
        const spin = ring.clockwise ? 360 : -360;
        const transition = {
          duration: ring.durationSeconds,
          ease: 'linear' as const,
          repeat: Infinity,
        };
        return (
          <motion.div
            key={`ring-${ring.radius}`}
            aria-hidden="true"
            className="absolute inset-0"
            animate={running ? { rotate: spin } : undefined}
            transition={transition}
          >
            {ring.nodes.map((node) => {
              const tech = technologyIndex.get(node.techId);
              if (!tech) return null;
              return (
                <div
                  key={node.techId}
                  style={polar(ring.radius, node.angle)}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    animate={running ? { rotate: -spin } : undefined}
                    transition={transition}
                    className="group relative grid size-9 place-items-center rounded-xl border border-white/10 bg-ink-800/90 shadow-lg shadow-black/40 sm:size-11 md:size-12"
                  >
                    <TechIcon tech={tech} className="size-5 sm:size-6" />
                    <span className="pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded bg-ink-950 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted opacity-0 transition-opacity group-hover:opacity-100">
                      {tech.name}
                    </span>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        );
      })}
    </motion.div>
  );
}
