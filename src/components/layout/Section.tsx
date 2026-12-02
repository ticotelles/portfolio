import type { ReactNode } from 'react';
import type { SectionId } from '@/types';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/utils/cn';

interface SectionProps {
  id: SectionId;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  /** "raised" cria um nível de profundidade acima do fundo. */
  tone?: 'base' | 'raised';
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  description,
  tone = 'base',
  className,
  children,
}: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        'relative scroll-mt-16 py-24 md:py-32',
        tone === 'raised' && 'border-y border-line bg-ink-900/50',
        className,
      )}
    >
      <div className="container-page">
        <Reveal className="mb-12 max-w-2xl md:mb-16">
          <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            <span>{index}</span>
            <span aria-hidden="true" className="h-px w-8 bg-accent/40" />
            <span className="text-fg-subtle">// {eyebrow}</span>
          </p>
          <h2 id={headingId} className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            {title}
          </h2>
          {description ? <p className="mt-5 text-base leading-relaxed text-fg-muted md:text-lg">{description}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
