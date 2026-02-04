import { Component, Input, forwardRef, signal, computed } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { InputSize, InputType } from './input.types';
import { INPUT_BASE, INPUT_SIZES, INPUT_STATES } from './input.variants';
import { cn } from '../../utils/class-merge.util';

@Component({
  selector: 'ui-input',
  standalone: true,
  template: `<input
    [attr.type]="type"
    [placeholder]="placeholder"
    [disabled]="disabled()"
    [value]="value()"
    [class]="classes()"
    (input)="handleInput($event)"
    (blur)="markAsTouched()"
  /> `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent implements ControlValueAccessor {
  @Input() placeholder = '';
  @Input() type: InputType = 'text';
  @Input() size: InputSize = 'md';
  @Input() invalid = false;
  @Input() class = '';

  protected value = signal('');
  protected disabled = signal(false);

  protected classes = computed(() =>
    cn(
      INPUT_BASE,
      INPUT_SIZES[this.size],
      this.invalid ? INPUT_STATES.error : INPUT_STATES.default,
      this.class,
    ),
  );

  private onChange = (_: any) => {};
  private onTouched = () => {};

  writeValue(value: string): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  handleInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.value.set(value);
    this.onChange(value);
  }

  markAsTouched() {
    this.onTouched();
  }
}
