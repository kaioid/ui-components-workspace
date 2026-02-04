import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmptyStateSize } from './empty-state.types';
import { cn } from '../../utils/class-merge.util';

@Component({
  selector: 'ui-empty-state',
  standalone: true,
  imports: [CommonModule],
  template: `<div [class]="containerClasses()">
    <!-- Icon -->
    @if (showIcon) {
      <div class="mb-2 text-gray-400">
        <ng-content select="[icon]"></ng-content>
      </div>
    }

    <!-- Title -->
    <h3 [class]="titleClasses()">
      {{ title }}
    </h3>

    <!-- Description -->
    @if (description) {
      <p [class]="descriptionClasses()">
        {{ description }}
      </p>
    }

    <!-- Action -->
    <div class="mt-2">
      <ng-content select="[action]"></ng-content>
    </div>
  </div> `,
})
export class EmptyStateComponent {
  @Input() title = 'Nenhum dado encontrado';
  @Input() description?: string;
  @Input() size: EmptyStateSize = 'md';
  @Input() class = '';
  @Input() showIcon = false;


  readonly containerClasses = computed(() =>
    cn(
      'flex flex-col items-center justify-center text-center text-gray-500',
      this.size === 'sm' && 'py-6 gap-2',
      this.size === 'md' && 'py-10 gap-3',
      this.size === 'lg' && 'py-16 gap-4',
      this.class,
    ),
  );

  readonly titleClasses = computed(() =>
    cn(
      'font-medium text-gray-700',
      this.size === 'sm' && 'text-sm',
      this.size === 'md' && 'text-base',
      this.size === 'lg' && 'text-lg',
    ),
  );

  readonly descriptionClasses = computed(() =>
    cn(
      'text-gray-500',
      this.size === 'sm' && 'text-xs',
      this.size === 'md' && 'text-sm',
      this.size === 'lg' && 'text-base',
    ),
  );
}
