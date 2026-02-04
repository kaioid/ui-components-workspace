import { Component, Input, computed } from '@angular/core';
import { cn } from '../../utils/class-merge.util';
import { StackAlign, StackDirection, StackGap, StackJustify } from './stack.types';
import { STACK_ALIGN, STACK_BASE, STACK_DIRECTION, STACK_GAP, STACK_JUSTIFY } from './stack.variants';

@Component({
  selector: 'ui-stack',
  standalone: true,
  template: `<div [class]="classes()"><ng-content /></div>`,
})
export class StackComponent {
  @Input() direction: StackDirection = 'col';
  @Input() gap: StackGap = 'md';
  @Input() align: StackAlign = 'stretch';
  @Input() justify: StackJustify = 'start';
  @Input() wrap = false;

  @Input() class = '';

  readonly classes = computed(() =>
    cn(
      STACK_BASE,
      STACK_DIRECTION[this.direction],
      STACK_GAP[this.gap],
      STACK_ALIGN[this.align],
      STACK_JUSTIFY[this.justify],
      this.wrap && 'flex-wrap',
      this.class,
    ),
  );
}
