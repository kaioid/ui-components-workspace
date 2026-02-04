import { ButtonVariant, ButtonSize } from './button.types';

export const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none';

export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-ring',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 focus:ring-ring',
  danger: 'bg-danger text-danger-foreground hover:bg-danger/90 focus:ring-ring',
  ghost: 'bg-transparent text-foreground hover:bg-muted',
};

export const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm rounded-md',
  md: 'h-10 px-4 text-sm rounded-lg',
  lg: 'h-12 px-6 text-base rounded-xl',
};
