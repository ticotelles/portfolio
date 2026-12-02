import { MotionConfig } from 'framer-motion';
import { Background } from '@/components/layout/Background';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { About } from '@/components/sections/About';
import { Certifications } from '@/components/sections/Certifications';
import { Contact } from '@/components/sections/Contact';
import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Technologies } from '@/components/sections/Technologies';

export default function App() {
  return (
    // reducedMotion="user": respeita prefers-reduced-motion em todas as animações de transform.
    <MotionConfig reducedMotion="user">
      <a
        href="#conteudo"
        className="sr-only z-[70] rounded-lg bg-accent px-4 py-2 text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Pular para o conteúdo
      </a>
      <Background />
      <ScrollProgress />
      <Navbar />
      <main id="conteudo">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Technologies />
        <Certifications />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
