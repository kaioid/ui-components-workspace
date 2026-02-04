import { Component, Input, computed } from '@angular/core';
import { CardPadding, CardVariant } from './card.types';
import { CARD_BASE, CARD_PADDING, CARD_VARIANTS } from './card.variants';
import { cn } from '../../utils/class-merge.util';

@Component({
  selector: 'ui-card',
  standalone: true,
  template: `<div [class]="classes()">
    <ng-content></ng-content>
  </div> `,
})
export class CardComponent {
  @Input() variant: CardVariant = 'default';
  @Input() padding: CardPadding = 'md';
  @Input() class = '';

  readonly classes = computed(() =>
    cn(CARD_BASE, CARD_VARIANTS[this.variant], CARD_PADDING[this.padding], this.class),
  );
}
