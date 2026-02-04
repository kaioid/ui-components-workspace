import { Component, Input, computed, ViewEncapsulation  } from '@angular/core';
import { BUTTON_BASE, BUTTON_SIZES, BUTTON_VARIANTS } from './button.variants';
import { cn } from '../../utils/class-merge.util';
import { ButtonVariant, ButtonSize } from './button.types';

@Component({
  selector: 'ui-button',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  template: `<button [attr.type]="type" [disabled]="disabled || loading" [class]="classes()">
    @if (loading) {
      <span
        class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      ></span>
    }

    <ng-content />
  </button> `,
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() loading = false;
  @Input() disabled = false;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() class = '';

  readonly classes = computed(() =>
    cn(
      BUTTON_BASE,
      BUTTON_VARIANTS[this.variant],
      BUTTON_SIZES[this.size],
      this.loading && 'pointer-events-none',
      this.class,
    ),
  );
}
