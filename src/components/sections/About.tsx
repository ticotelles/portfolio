import { Section } from '@/components/layout/Section';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal';
import { GlowCard } from '@/components/ui/GlowCard';

const facts: ReadonlyArray<{ key: string; value: string }> = [
  { key: 'formacao', value: 'Sistemas de Informação — IFNMG' },
  { key: 'foco', value: 'Full Stack (web e desktop)' },
  { key: 'stack', value: 'C# · .NET · React · TypeScript · PostgreSQL' },
  { key: 'estudando', value: 'AWS · Java · Spring' },
  { key: 'interesses', value: 'Arquitetura de software, cloud e IA' },
];

export function About() {
  return (
    <Section id="sobre" index="02" eyebrow="sobre" title="Código que resolve problemas reais.">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-fg-muted md:text-lg">
          <Reveal>
            <p>
              Sou estudante de Sistemas de Informação no IFNMG e desenvolvedor Full Stack Júnior, com cerca de um ano e
              meio de experiência construindo e mantendo software. Já atuei em aplicações web e desktop, de interfaces em
              React e TypeScript a APIs em C# e .NET, com PostgreSQL na camada de dados.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              Tenho experiência com sistemas legados: entender o que já existe, evoluir com segurança e automatizar
              processos do dia a dia da empresa. Isso me ensinou a ler código de outras pessoas e a priorizar clareza.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p>
              Hoje estudo cloud na AWS e Java com Spring, e me interesso por arquitetura de software e inteligência
              artificial. Busco uma oportunidade para crescer em back-end ou full stack.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <GlowCard>
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="ml-2 font-mono text-xs text-fg-subtle">arthur.config.ts</span>
            </div>
            <StaggerGroup className="space-y-2.5 p-5 font-mono text-[13px] leading-relaxed">
              <StaggerItem>
                <span className="text-signal">const</span> <span className="text-fg">arthur</span>{' '}
                <span className="text-fg-subtle">=</span> {'{'}
              </StaggerItem>
              {facts.map((fact) => (
                <StaggerItem key={fact.key} className="pl-4">
                  <span className="text-fg-muted">{fact.key}</span>
                  <span className="text-fg-subtle">: </span>
                  <span className="text-accent">&quot;{fact.value}&quot;</span>
                  <span className="text-fg-subtle">,</span>
                </StaggerItem>
              ))}
              <StaggerItem>{'}'}</StaggerItem>
            </StaggerGroup>
          </GlowCard>
        </Reveal>
      </div>
    </Section>
  );
}
