import { Component, Input } from '@angular/core';
import { FormFieldStatus } from './form-field.types';

@Component({
  selector: 'ui-form-field',
  standalone: true,
  template: `<div class="flex flex-col gap-1">
    <!-- Label -->
    @if (label) {
      <label class="text-sm font-medium text-gray-700">
        {{ label }}
        <span If="required" class="text-red-500">*</span>
      </label>
    }

    <!-- Campo -->
    <ng-content></ng-content>

    <!-- Error -->
    @if (showError) {
      <span class="text-xs text-red-500">
        {{ error }}
      </span>
    }

    <!-- Hint -->
    @if (hint && !showError) {
      <span class="text-xs text-gray-500">
        {{ hint }}
      </span>
    }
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
