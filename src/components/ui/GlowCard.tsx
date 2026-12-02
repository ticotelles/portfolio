import type { PointerEvent, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
}

/** Card cuja borda e spotlight acompanham o cursor via variáveis CSS (sem re-render). */
export function GlowCard({ children, className }: GlowCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn(
        'glow-card rounded-2xl border border-line bg-ink-900/70 transition-transform duration-300 hover:-translate-y-1',
        className,
      )}
    >
      {children}
    </div>
  );
}
