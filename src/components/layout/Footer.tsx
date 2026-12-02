import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col items-start justify-between gap-4 py-8 font-mono text-xs text-fg-subtle sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <p className="hidden md:block">React · TypeScript · Tailwind · Framer Motion</p>
        <a href="#inicio" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
          Voltar ao topo <ArrowUp className="size-3.5" />
        </a>
      </div>
    </footer>
  );
}
