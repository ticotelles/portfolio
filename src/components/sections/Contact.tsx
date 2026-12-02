import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Button, ButtonLink } from '@/components/ui/Button';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import { profile } from '@/data/profile';
import { useClipboard } from '@/hooks/useClipboard';

export function Contact() {
  const { copied, copy } = useClipboard();

  return (
    <Section
      id="contato"
      index="08"
      eyebrow="contato"
      title="Vamos construir algo interessante juntos?"
      className="min-h-[70svh]"
    >
      <Reveal className="max-w-3xl">
        <p className="max-w-xl text-lg leading-relaxed text-fg-muted">
          Estou aberto a oportunidades como Desenvolvedor Back-end, Full Stack ou Estagiário. Se tiver um projeto ou uma
          vaga, vai ser um prazer conversar.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 flex w-fit max-w-full items-center gap-3 break-all rounded-2xl border border-line bg-ink-900/70 px-5 py-4 font-mono text-sm transition-colors hover:border-accent/40 sm:text-base"
        >
          <Mail className="size-5 shrink-0 text-accent" />
          {profile.email}
        </a>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button
            onClick={() => void copy(profile.email)}
            aria-live="polite"
            icon={
              <span className="relative grid size-4 place-items-center">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'check' : 'copy'}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute"
                  >
                    {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                  </motion.span>
                </AnimatePresence>
              </span>
            }
          >
            {copied ? 'E-mail copiado!' : 'Copiar e-mail'}
          </Button>
          <ButtonLink
            variant="secondary"
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            icon={<Download className="size-4" />}
          >
            Baixar currículo
          </ButtonLink>
        </div>

        <ul className="mt-10 flex flex-wrap gap-3">
          <li>
            <motion.a
              whileHover={{ y: -2 }}
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-fg-muted transition-colors hover:border-accent/40 hover:text-fg"
            >
              <GithubIcon className="size-5" />
              GitHub
              <span className="sr-only">(abre em nova aba)</span>
            </motion.a>
          </li>
          <li>
            <motion.a
              whileHover={{ y: -2 }}
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-fg-muted transition-colors hover:border-accent/40 hover:text-fg"
            >
              <LinkedinIcon className="size-5" />
              LinkedIn
              <span className="sr-only">(abre em nova aba)</span>
            </motion.a>
          </li>
        </ul>
      </Reveal>
    </Section>
  );
}
