import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'secondary';

const base =
  'group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium text-sm transition-colors duration-200';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-ink-950 hover:bg-white',
  secondary: 'border border-white/10 bg-white/[0.03] text-fg hover:border-accent/40 hover:bg-white/[0.06]',
};

interface CommonProps {
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

type ButtonLinkProps = CommonProps & Omit<HTMLMotionProps<'a'>, 'children' | 'className'>;
type ButtonProps = CommonProps & Omit<HTMLMotionProps<'button'>, 'children' | 'className'>;

export function ButtonLink({ variant = 'primary', icon, children, className, ...rest }: ButtonLinkProps) {
  return (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn(base, variants[variant], className)}
      {...rest}
    >
      {children}
      {icon}
    </motion.a>
  );
}

export function Button({ variant = 'primary', icon, children, className, type = 'button', ...rest }: ButtonProps) {
  return (
    <motion.button
      type={type}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn(base, variants[variant], className)}
      {...rest}
    >
      {children}
      {icon}
    </motion.button>
  );
}
