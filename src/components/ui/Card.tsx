import { type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@utils/index';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}

export default function Card({ children, className, hoverable = true, ...props }: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        'bg-surface-container-lowest rounded-3xl p-7 border border-border-subtle',
        hoverable && 'transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:bg-surface-container-low',
        className,
      )}
    >
      {children}
    </div>
  );
}
