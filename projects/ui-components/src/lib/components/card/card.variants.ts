import { CardPadding, CardVariant } from './card.types';

export const CARD_BASE = 'relative w-full rounded-xl bg-card text-card-foreground';

export const CARD_VARIANTS: Record<CardVariant, string> = {
  default: 'border border-border',
  outlined: 'border-2 border-border',
  elevated: 'shadow-lg',
};

export const CARD_PADDING: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};
