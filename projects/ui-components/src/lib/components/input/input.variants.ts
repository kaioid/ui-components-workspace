import { InputSize } from './input.types';

export const INPUT_BASE =
  'block w-full border bg-transparent text-foreground placeholder:text-muted-foreground transition-colors outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed';

export const INPUT_SIZES: Record<InputSize, string> = {
  sm: 'h-8 px-2 text-sm rounded-md',
  md: 'h-10 px-3 text-sm rounded-lg',
  lg: 'h-12 px-4 text-base rounded-xl',
};

export const INPUT_STATES = {
  default: 'border-input focus:border-primary focus:ring-ring/20',
  error: 'border-danger focus:border-danger focus:ring-danger/20',
};
