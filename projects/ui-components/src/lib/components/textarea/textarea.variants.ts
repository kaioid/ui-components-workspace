import { TextAreaSize, TextAreaResize } from './textarea.types';

export const TEXTAREA_BASE =
  'block w-full border transition-colors outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed';

export const TEXTAREA_SIZES: Record<TextAreaSize, string> = {
  sm: 'min-h-[64px] px-2 py-1 text-sm rounded-md',
  md: 'min-h-[96px] px-3 py-2 text-sm rounded-lg',
  lg: 'min-h-[128px] px-4 py-3 text-base rounded-xl',
};

export const TEXTAREA_STATES = {
  default: 'border-gray-300 focus:border-primary focus:ring-primary/20',
  error: 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
};

export const TEXTAREA_RESIZE: Record<TextAreaResize, string> = {
  none: 'resize-none',
  vertical: 'resize-y',
  horizontal: 'resize-x',
  both: 'resize',
};
