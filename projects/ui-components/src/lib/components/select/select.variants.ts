import { SelectSize } from './select.types';

export const SELECT_TRIGGER_BASE =
  'flex items-center justify-between w-full border bg-white cursor-pointer transition-colors focus:outline-none focus:ring-2';

export const SELECT_TRIGGER_SIZES: Record<SelectSize, string> = {
  sm: 'h-8 px-2 text-sm rounded-md',
  md: 'h-10 px-3 text-sm rounded-lg',
  lg: 'h-12 px-4 text-base rounded-xl',
};

export const SELECT_STATES = {
  default: 'border-gray-300 focus:ring-primary/20',
  error: 'border-red-500 focus:ring-red-500/20',
};

export const SELECT_PANEL =
  'absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg border bg-white shadow-lg';
