import { StackAlign, StackDirection, StackGap, StackJustify } from './stack.types';

export const STACK_BASE = 'flex';

export const STACK_DIRECTION: Record<StackDirection, string> = {
  row: 'flex-row',
  col: 'flex-col',
};

export const STACK_GAP: Record<StackGap, string> = {
  none: 'gap-0',
  xs: 'gap-2',
  sm: 'gap-3',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
};

export const STACK_ALIGN: Record<StackAlign, string> = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

export const STACK_JUSTIFY: Record<StackJustify, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
};
