import { useEffect, useState } from 'react';
import { ArrowUpRight, Eye, X } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { StaggerGroup, StaggerItem } from '@/components/ui/Reveal';
import { GlowCard } from '@/components/ui/GlowCard';
import { Button, ButtonLink } from '@/components/ui/Button';
import { GithubIcon } from '@/components/ui/BrandIcons';
import { projects } from '@/data/projects';
import { technologyIndex } from '@/data/technologies';
import type { Project } from '@/types';

function ProjectPreview({ project }: { project: Project }) {
  const { image } = project;
  return (
    <div className="relative aspect-[16/9] p-2 overflow-hidden rounded-t-2xl border-b border-line bg-ink-800">
      {image ? (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className="size-full rounded-t-2xl object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
        />
      ) : (
        <div
          aria-hidden="true"
          className="grid size-full place-items-center bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:28px_28px] transition-transform duration-700 ease-out group-hover/card:scale-105"
        >
          <span className="rounded-lg border border-white/10 bg-ink-950/80 px-3 py-1.5 font-mono text-xs text-fg-subtle">
            {'<preview />'}
          </span>
        </div>
      )}
      {project.isPlaceholder ? (
        <span className="absolute left-3 top-3 rounded-md border border-accent/30 bg-ink-950/80 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
          {project.placeholder}
        </span>
      ) : null}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    if (!isDetailsOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsDetailsOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDetailsOpen]);

  return (
    <>
      <GlowCard className="group/card h-full">
        <article className="flex h-full flex-col">
          <ProjectPreview project={project} />

          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-2xl font-bold tracking-tight">{project.name}</h3>
            <p className="mt-2 leading-relaxed text-fg-muted">{project.description}</p>

            <div className="mt-5 rounded-xl border border-line bg-white/[0.02] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Problema resolvido</p>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{project.problem}</p>
            </div>

            {/* <ul className="mt-5 space-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm text-fg-muted">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-sm bg-accent" />
                  {feature}
                </li>
              ))}
            </ul> */}

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack tecnológica">
              {project.techIds.map((techId) => {
                const tech = technologyIndex.get(techId);
                return tech ? (
                  <li
                    key={techId}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-fg-muted transition-colors group-hover/card:border-accent/25"
                  >
                    {tech.name}
                  </li>
                ) : null;
              })}
            </ul>

            <div className="mt-auto flex flex-wrap gap-3 pt-7">
              <Button
                variant="secondary"
                icon={<Eye className="size-4" />}
                className="px-3.5 py-2"
                onClick={() => setIsDetailsOpen(true)}
                aria-haspopup="dialog"
              >
                Ver detalhes
              </Button>
            </div>
          </div>
        </article>
      </GlowCard>

      {isDetailsOpen ? (
        <div
          className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-ink-950/85 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsDetailsOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-title-${project.id}`}
            className="relative my-8 max-h-[calc(100vh-4rem)] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-ink-900 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsDetailsOpen(false)}
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-lg border border-white/10 bg-ink-950/80 text-fg-muted transition-colors hover:border-accent/40 hover:text-fg"
              aria-label="Fechar detalhes"
            >
              <X className="size-5" />
            </button>

            {project.image ? (
              <img
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                className="aspect-video w-full rounded-t-2xl object-cover"
              />
            ) : null}

            <div className="p-6 sm:p-8">
              <h2 id={`project-title-${project.id}`} className="pr-12 text-3xl font-bold tracking-tight">
                {project.name}
              </h2>
              <p className="mt-3 leading-relaxed text-fg-muted">{project.description}</p>

              <div className="mt-6 rounded-xl border border-line bg-white/[0.02] p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Problema resolvido</p>
                <p className="mt-2 leading-relaxed text-fg-muted">{project.problem}</p>
              </div>

              <h3 className="mt-6 font-semibold">Principais funcionalidades</h3>
              <ul className="mt-3 space-y-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-fg-muted">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-sm bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
                {project.techIds.map((techId) => {
                  const tech = technologyIndex.get(techId);
                  return tech ? (
                    <li key={techId} className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-fg-muted">
                      {tech.name}
                    </li>
                  ) : null;
                })}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.demo ? (
                  <ButtonLink
                    href={project.demo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={<ArrowUpRight className="size-4" />}
                  >
                    Ver projeto
                  </ButtonLink>
                ) : (
                  <Button variant="secondary" disabled icon={<ArrowUpRight className="size-4" />}>
                    Ver projeto
                  </Button>
                )}
                {project.github ? (
                  <a
                    href={project.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-sm text-fg-muted hover:border-accent/40 hover:text-fg"
                  >
                    <GithubIcon className="size-4" />
                    {project.github.label}
                  </a>
                ) : null}
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}

export function Projects() {
  return (
    <Section
      id="projetos"
      index="04"
      eyebrow="projetos"
      title="O que construí."
      description="Cada projeto com o problema que resolve, as funcionalidades e a stack usada."
    >
      <StaggerGroup className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <StaggerItem key={project.id}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
