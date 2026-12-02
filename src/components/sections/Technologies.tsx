import { Section } from '@/components/layout/Section';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal';
import { TechIcon } from '@/components/ui/TechIcon';
import { techCategories } from '@/data/technologies';

export function Technologies() {
  return (
    <Section
      id="tecnologias"
      index="05"
      eyebrow="tecnologias"
      title="Ferramentas do dia a dia."
      description="Do banco de dados à interface, organizadas por camada."
      tone="raised"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {techCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <Reveal key={category.id} delay={(index % 2) * 0.08}>
              <section
                aria-labelledby={`tech-${category.id}`}
                className="h-full rounded-2xl border border-line bg-ink-900/70 p-6"
              >
                <header className="mb-6 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-accent/25 bg-accent/[0.06] text-accent">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 id={`tech-${category.id}`} className="text-lg font-bold leading-tight">
                      {category.title}
                    </h3>
                    <p className="font-mono text-xs text-fg-subtle">{category.caption}</p>
                  </div>
                </header>

                <StaggerGroup>
                  <ul className="flex flex-wrap gap-2.5">
                    {category.technologies.map((tech) => (
                      <li key={tech.id}>
                        <StaggerItem>
                          <span className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-sm text-fg-muted transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-fg">
                            <TechIcon tech={tech} className="size-5" />
                            {tech.name}
                          </span>
                        </StaggerItem>
                      </li>
                    ))}
                  </ul>
                </StaggerGroup>
              </section>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
