import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems, sectionIds } from '@/data/navigation';
import { profile } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/utils/cn';
import { EASE_OUT } from '@/utils/motion';

export function Navbar() {
  const scrolled = useScrolled(24);
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled || open ? 'border-line bg-ink-950/75 backdrop-blur-xl' : 'border-transparent bg-transparent',
      )}
    >
      <nav aria-label="Navegação principal" className="container-page flex h-16 items-center justify-between">
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 font-display text-base font-bold tracking-tight"
        >
          <span className="grid size-8 place-items-center rounded-lg border border-accent/40 font-mono text-xs text-accent">
            AT
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = item.matches.includes(active);
            return (
              <li key={item.target}>
                <a
                  href={`#${item.target}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'relative block rounded-full px-3.5 py-2 text-sm transition-colors',
                    isActive ? 'text-fg' : 'text-fg-muted hover:text-fg',
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.06]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="border-t border-line lg:hidden"
          >
            <ul className="container-page flex flex-col py-3">
              {navItems.map((item, index) => {
                const isActive = item.matches.includes(active);
                return (
                  <motion.li
                    key={item.target}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.3, ease: EASE_OUT }}
                  >
                    <a
                      href={`#${item.target}`}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-3 py-3.5 text-base',
                        isActive ? 'bg-white/[0.05] text-fg' : 'text-fg-muted',
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-accent">{isActive ? '●' : String(index + 1).padStart(2, '0')}</span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
