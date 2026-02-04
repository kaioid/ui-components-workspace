import { Component, Input, forwardRef, HostBinding, EventEmitter, Output } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CheckboxSize } from './checkbox.types';
import { cn } from '../../utils/class-merge.util';

@Component({
  selector: 'ui-checkbox',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true,
    },
  ],
  template: `<label [class]="checkboxClasses">
    <span [class]="boxClasses">
      <!-- Check -->
      @if (value && !indeterminate) {
        <svg
          class="h-3 w-3 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      }

      <!-- Indeterminate -->
      @if (indeterminate) {
        <span class="h-0.5 w-3 bg-white rounded"></span>
      }
    </span>

    @if (label) {
      <span class="text-sm text-gray-700">
        {{ label }}
      </span>
    }

    <input
      type="checkbox"
      class="hidden"
      [checked]="value"
      [disabled]="disabled"
      (change)="toggle()"
    />
  </label> `,
})
export class CheckboxComponent implements ControlValueAccessor {
  @Input() label?: string;
  @Input() disabled = false;
  @Input() indeterminate = false;
  @Input() size: CheckboxSize = 'md';
  @Input() class = '';
  @Input() value = false;

  @Output() change = new EventEmitter<boolean>();


  private onChange = (_: boolean) => {};
  private onTouched = () => {};

  writeValue(value: boolean): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
  }

  toggle() {
    if (this.disabled) return;

    this.value = !this.value;
    this.indeterminate = false;

    this.onChange(this.value);
    this.onTouched();
    this.change.emit(this.value);
  }

  get checkboxClasses() {
    return cn(
      'flex items-center gap-2 cursor-pointer select-none',
      this.disabled && 'opacity-50 cursor-not-allowed',
      this.class,
    );
  }

  get boxClasses() {
    return cn(
      'flex items-center justify-center rounded border transition',
      this.size === 'sm' && 'h-4 w-4',
      this.size === 'md' && 'h-5 w-5',
      this.value && 'bg-primary border-primary',
      !this.value && 'border-gray-300',
      this.indeterminate && 'bg-primary border-primary',
    );
  }
}
