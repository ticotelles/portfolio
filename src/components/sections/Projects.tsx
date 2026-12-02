import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { StaggerGroup, StaggerItem } from '@/components/ui/Reveal';
import { GlowCard } from '@/components/ui/GlowCard';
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
  return (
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

          <ul className="mt-5 space-y-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-sm text-fg-muted">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-sm bg-accent" />
                {feature}
              </li>
            ))}
          </ul>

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

          {project.github || project.demo ? (
            <div className="mt-auto flex flex-wrap gap-3 pt-7">
              {project.github ? (
                <a
                  href={project.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-sm text-fg-muted transition-colors hover:border-accent/40 hover:text-fg"
                >
                  <GithubIcon className="size-4" />
                  {project.github.label}
                </a>
              ) : null}
              {project.demo ? (
                <a
                  href={project.demo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-white"
                >
                  {project.demo.label}
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </article>
    </GlowCard>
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
