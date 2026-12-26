import React from 'react';
import { cn } from '../../lib/utils';

const variantClasses = {
  default: 'border-transparent bg-primary text-primary-foreground hover:opacity-90',
  secondary: 'border-transparent bg-secondary text-secondary-foreground hover:opacity-90',
  destructive: 'border-transparent bg-red-600 text-white hover:bg-red-500',
  outline: 'text-foreground'
};

function Badge({ className, variant = 'default', ...props }) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
