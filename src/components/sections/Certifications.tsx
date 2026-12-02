import { ArrowUpRight, Award, GraduationCap, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { StaggerGroup, StaggerItem } from '@/components/ui/Reveal';
import { GlowCard } from '@/components/ui/GlowCard';
import { credentials } from '@/data/credentials';
import type { CredentialKind } from '@/types';

const kindMeta: Record<CredentialKind, { label: string; icon: LucideIcon }> = {
  education: { label: 'Formação', icon: GraduationCap },
  training: { label: 'Treinamento', icon: Award },
  certification: { label: 'Certificação', icon: ShieldCheck },
};

export function Certifications() {
  return (
    <Section
      id="certificacoes"
      index="06"
      eyebrow="formação"
      title="Formação e certificações."
      description="Base acadêmica e trilha em cloud."
    >
      <StaggerGroup className="grid gap-6 md:grid-cols-3">
        {credentials.map((credential) => {
          const meta = kindMeta[credential.kind];
          const Icon = meta.icon;
          return (
            <StaggerItem key={credential.id} className="h-full">
              <GlowCard className="flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl border border-accent/25 bg-accent/[0.06] text-accent">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">{meta.label}</span>
                </div>

                <h3 className="mt-6 text-xl font-bold leading-snug tracking-tight">{credential.title}</h3>
                <p className="mt-1 text-fg-muted">{credential.issuer}</p>
                {credential.period ? <p className="mt-3 font-mono text-xs text-accent">{credential.period}</p> : null}
                {credential.note ? <p className="mt-2 text-sm text-fg-subtle">{credential.note}</p> : null}

                {credential.validationUrl ? (
                  <a
                    href={credential.validationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-fg-muted transition-colors hover:text-accent"
                  >
                    Validar credencial
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ) : null}
              </GlowCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </Section>
  );
}
