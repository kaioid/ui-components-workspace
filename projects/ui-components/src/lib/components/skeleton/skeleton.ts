import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonSize, SkeletonVariant } from './skeleton.types';
import { cn } from '../../utils/class-merge.util';

@Component({
  selector: 'ui-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `@if (variant === 'avatar') {
      <div
        [class]="skeletonClasses()"
        [style.width]="lineHeight"
        [style.height]="lineHeight"
        class="rounded-full"
      ></div>

    } @else {
      <div class="flex flex-col gap-2">
        @for (_ of skeletonArray; track $index) {
          <div [class]="skeletonClasses()" [style.width]="width" [style.height]="lineHeight"></div>
        }
      </div>
    } `,
})
export class SkeletonComponent {
  @Input() variant: SkeletonVariant = 'text';
  @Input() size: SkeletonSize = 'md';
  @Input() lines = 1;
  @Input() width = '100%';
  @Input() height?: string;
  @Input() rounded = true;
  @Input() class = '';

  readonly skeletonClasses = computed(() =>
    cn('animate-pulse bg-muted', this.rounded && 'rounded', this.class),
  );

  get lineHeight() {
    if (this.height) return this.height;

    if (this.variant === 'avatar') {
      return this.size === 'sm' ? '32px' : this.size === 'lg' ? '56px' : '40px';
    }

    return this.size === 'sm' ? '12px' : this.size === 'lg' ? '20px' : '16px';
  }

  get isAvatar() {
    return this.variant === 'avatar';
  }

  get isRect() {
    return this.variant === 'rect';
  }

  get skeletonArray() {
    return Array.from({ length: this.lines });
  }
}
