import { Component, Input, forwardRef, signal, computed } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { TextAreaResize, TextAreaSize } from './textarea.types';
import {
  TEXTAREA_BASE,
  TEXTAREA_RESIZE,
  TEXTAREA_SIZES,
  TEXTAREA_STATES,
} from './textarea.variants';
import { cn } from '../../utils/class-merge.util';

@Component({
  selector: 'ui-textarea',
  standalone: true,
  template: `<textarea
    [rows]="rows"
    [placeholder]="placeholder"
    [disabled]="disabled()"
    [value]="value()"
    [class]="classes()"
    (input)="handleInput($event)"
    (blur)="markAsTouched()"
  ></textarea> `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextAreaComponent),
      multi: true,
    },
  ],
})
export class TextAreaComponent implements ControlValueAccessor {
  @Input() placeholder = '';
  @Input() size: TextAreaSize = 'md';
  @Input() resize: TextAreaResize = 'vertical';
  @Input() rows = 3;
  @Input() invalid = false;
  @Input() class = '';

  protected value = signal('');
  protected disabled = signal(false);

  protected classes = computed(() =>
    cn(
      TEXTAREA_BASE,
      TEXTAREA_SIZES[this.size],
      TEXTAREA_RESIZE[this.resize],
      this.invalid ? TEXTAREA_STATES.error : TEXTAREA_STATES.default,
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
    const value = (event.target as HTMLTextAreaElement).value;
    this.value.set(value);
    this.onChange(value);
  }

  markAsTouched() {
    this.onTouched();
  }
}
