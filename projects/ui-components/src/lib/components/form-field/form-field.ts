import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormFieldStatus } from './form-field.types';

@Component({
  selector: 'ui-form-field',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="flex flex-col gap-1">
    <!-- Label -->
    <label *ngIf="label" class="text-sm font-medium text-gray-700">
      {{ label }}
      <span *ngIf="required" class="text-red-500">*</span>
    </label>

    <!-- Campo -->
    <ng-content></ng-content>

    <!-- Error -->
    <span *ngIf="showError" class="text-xs text-red-500">{{ error }}</span>

    <!-- Hint -->
    <span *ngIf="hint && !showError" class="text-xs text-gray-500">{{ hint }}</span>
  </div> `,
})
export class FormFieldComponent {
  @Input() label?: string;
  @Input() hint?: string;
  @Input() error?: string;
  @Input() required = false;
  @Input() status: FormFieldStatus = 'default';

  get showError() {
    return this.status === 'error' && !!this.error;
  }
}
