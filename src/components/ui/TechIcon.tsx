import { useState } from 'react';
import type { Technology } from '@/types';
import { cn } from '@/utils/cn';

const ICON_BASE_URL = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

interface TechIconProps {
  tech: Technology;
  className?: string;
}

/** Ícone oficial (Devicon) com fallback para monograma caso não carregue. */
export function TechIcon({ tech, className }: TechIconProps) {
  const [failed, setFailed] = useState(false);

  if (!tech.iconPath || failed) {
    return (
      <span
        aria-hidden="true"
        className={cn('grid place-items-center font-mono text-[0.7em] font-semibold text-accent', className)}
      >
        {tech.monogram}
      </span>
    );
  }

  return (
    <img
      src={`${ICON_BASE_URL}/${tech.iconPath}`}
      alt=""
      aria-hidden="true"
      width={24}
      height={24}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={cn('object-contain', tech.invert && 'invert', className)}
    />
  );
}
