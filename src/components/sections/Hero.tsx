import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, MapPin } from 'lucide-react';
import { profile } from '@/data/profile';
import { Button, ButtonLink } from '@/components/ui/Button';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import { OrbitalSystem } from '@/components/ui/OrbitalSystem';
import { EASE_OUT } from '@/utils/motion';

/** Revela o nome letra a letra, com máscara (apenas transform). */
function RevealName({ text, reduce }: { text: string; reduce: boolean }) {
  const words = text.split(' ');
  const offsets = words.reduce<number[]>((acc, _word, index) => {
    const previous = words[index - 1];
    acc.push(index === 0 || previous === undefined ? 0 : (acc[index - 1] ?? 0) + previous.length);
    return acc;
  }, []);

  return (
    <span aria-hidden="true" className="block">
      {words.map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          className={wordIndex > 0 ? 'mr-[0.2em] inline-block whitespace-nowrap text-fg-muted' : 'mr-[0.2em] inline-block whitespace-nowrap'}
        >
          {[...word].map((char, charIndex) => (
            <span key={charIndex} className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 + ((offsets[wordIndex] ?? 0) + charIndex) * 0.045, ease: EASE_OUT }}
              >
                {char}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

const fadeUp = (delay: number, reduce: boolean) => ({
  initial: reduce ? false : { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE_OUT },
});

export function Hero() {
  const reduce = useReducedMotion() ?? false;

  const scrollToProjects = () => {
    document.getElementById('projetos')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center pb-16 pt-24 md:pt-28"
    >
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-4">
        {/* Composição orbital: no mobile fica acima do texto, compacta */}
        <div className="order-1 mx-auto w-full max-w-[250px] sm:max-w-[360px] lg:order-2 lg:max-w-[520px]">
          <OrbitalSystem />
        </div>

        <div className="order-2 lg:order-1">
          <motion.p
            {...fadeUp(0.05, reduce)}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/[0.06] px-3.5 py-1.5 font-mono text-xs text-accent"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </motion.p>

          <h1 id="hero-title" aria-label={profile.name} className="text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl xl:text-8xl">
            <RevealName text={profile.name} reduce={reduce} />
          </h1>

          <motion.p {...fadeUp(0.7, reduce)} className="mt-5 font-mono text-sm text-accent sm:text-base">
            {'> '}
            {profile.role}
          </motion.p>

          <motion.p
            {...fadeUp(0.85, reduce)}
            className="mt-6 max-w-xl font-display text-2xl font-medium leading-snug text-fg sm:text-3xl"
          >
            Transformando ideias em <span className="text-accent">soluções digitais.</span>
          </motion.p>

          <motion.p {...fadeUp(1, reduce)} className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted">
            {profile.intro}
          </motion.p>

          <motion.div {...fadeUp(1.15, reduce)} className="mt-8 flex flex-wrap items-center gap-3">
            <Button onClick={scrollToProjects} icon={<ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />}>
              Ver projetos
            </Button>
            <ButtonLink
              variant="secondary"
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              icon={<Download className="size-4" />}
            >
              Baixar currículo
            </ButtonLink>
            <div className="flex items-center gap-2 sm:ml-2">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Arthur Telles (abre em nova aba)"
                className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-fg-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <GithubIcon className="size-5" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Arthur Telles (abre em nova aba)"
                className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-fg-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <LinkedinIcon className="size-5" />
              </motion.a>
            </div>
          </motion.div>

          <motion.p {...fadeUp(1.3, reduce)} className="mt-8 inline-flex items-center gap-2 font-mono text-xs text-fg-subtle">
            <MapPin className="size-3.5" />
            {profile.location}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
