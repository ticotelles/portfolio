import { motion } from 'framer-motion';
import { Section } from '@/components/layout/Section';
import { StaggerGroup, StaggerItem } from '@/components/ui/Reveal';
import { GlowCard } from '@/components/ui/GlowCard';
import { softSkills } from '@/data/softSkills';

export function Skills() {
  return (
    <Section
      id="skills"
      index="07"
      eyebrow="skills"
      title="Além do código."
      description="Habilidades que sustentam o trabalho técnico no dia a dia."
      tone="raised"
    >
      <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {softSkills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <StaggerItem key={skill.id} className="h-full">
              <GlowCard className="group h-full p-6">
                <div className="flex items-start justify-between">
                  <motion.span
                    whileHover={{ rotate: -8, scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 14 }}
                    className="grid size-12 place-items-center rounded-2xl border border-accent/25 bg-accent/[0.06] text-accent"
                  >
                    <Icon className="size-6" />
                  </motion.span>
                  <span className="font-mono text-xs text-fg-subtle transition-colors group-hover:text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold tracking-tight">{skill.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{skill.description}</p>
              </GlowCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </Section>
  );
}
