import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ModalSize } from './modal.types';

@Component({
  selector: 'ui-modal',
  standalone: true,
  template: `@if (open) {
    <div class="fixed inset-0 z-50 flex items-center justify-center">
      <!-- Backdrop -->
      <div class="absolute inset-0 bg-black/40" (click)="onBackdropClick()"></div>

      <!-- Modal -->
      <div
        class="relative z-10 w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
        [class.max-w-sm]="size === 'sm'"
        [class.max-w-lg]="size === 'lg'"
      >
        <ng-content></ng-content>
      </div>
    </div>
  }`,
})
export class ModalComponent {
  @Input() open = false;
  @Input() size: ModalSize = 'md';
  @Output() close = new EventEmitter<void>();

  onBackdropClick() {
    this.close.emit();
  }
}
