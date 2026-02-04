import { Component, Input, computed } from '@angular/core';
import { cn } from '../../utils/class-merge.util';
import { ContainerPadding, ContainerSize } from './container.types';
import { CONTAINER_BASE, CONTAINER_PADDING, CONTAINER_SIZES } from './container.variants';

@Component({
  selector: 'ui-container',
  standalone: true,
  template: `<div [class]="classes()"><ng-content /></div>`,
})
export class ContainerComponent {
  @Input() size: ContainerSize = 'xl';
  @Input() padding: ContainerPadding = 'md';
  @Input() center = true;
  @Input() class = '';

  readonly classes = computed(() =>
    cn(
      CONTAINER_BASE,
      this.center && 'mx-auto',
      CONTAINER_SIZES[this.size],
      CONTAINER_PADDING[this.padding],
      this.class,
    ),
  );
}
