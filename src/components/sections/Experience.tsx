import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/ui/Reveal';
import { GlowCard } from '@/components/ui/GlowCard';
import { experiences } from '@/data/experiences';
import { technologyIndex } from '@/data/technologies';

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <Section
      id="experiencia"
      index="03"
      eyebrow="experiência"
      title="Onde apliquei o que aprendi."
      description="Sistemas reais, com código legado, prazos e usuários de verdade."
      tone="raised"
    >
      <ol ref={listRef} className="relative space-y-10">
        <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-2 w-px bg-line" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : progress }}
          className="absolute bottom-0 left-[11px] top-2 w-px origin-top bg-accent"
        />

        {experiences.map((item) => (
          <li key={item.id} className="relative pl-10 md:pl-14">
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 grid size-6 place-items-center rounded-full border border-accent/50 bg-ink-950"
            >
              <Briefcase className="size-3 text-accent" />
            </span>

            <Reveal>
              <GlowCard className="p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">{item.period}</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">{item.role}</h3>
                <p className="mt-1 text-fg-muted">{item.company}</p>
                <p className="mt-5 max-w-2xl leading-relaxed text-fg-muted">{item.summary}</p>

                <ul className="mt-6 grid gap-3 md:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-sm bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <ul className="mt-7 flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
                  {item.techIds.map((techId) => {
                    const tech = technologyIndex.get(techId);
                    return tech ? (
                      <li
                        key={techId}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-fg-muted"
                      >
                        {tech.name}
                      </li>
                    ) : null;
                  })}
                </ul>
              </GlowCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
