import { Component, Input, forwardRef, signal, computed, HostListener } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { SelectOption, SelectSize } from './select.types';
import {
  SELECT_PANEL,
  SELECT_STATES,
  SELECT_TRIGGER_BASE,
  SELECT_TRIGGER_SIZES,
} from './select.variants';
import { cn } from '../../utils/class-merge.util';

@Component({
  selector: 'ui-select',
  standalone: true,
  template: `<div class="relative">
    <!-- Trigger -->
    <button type="button" [class]="triggerClasses()" (click)="toggle()">
      <span class="truncate" [class.text-gray-400]="!selectedLabel()">
        {{ selectedLabel() ?? placeholder }}
      </span>

      <span class="ml-2 text-gray-400">▾</span>
    </button>

    <!-- Panel -->
    @if (open()) {
      <div [class]="panelClasses">
        @for (option of options; track option) {
          <button
            type="button"
            class="flex w-full px-3 py-2 text-sm text-left hover:bg-gray-100 disabled:opacity-50"
            [disabled]="option.disabled"
            (click)="select(option)"
          >
            {{ option.label }}
          </button>
        }
      </div>
    }
  </div> `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
})
export class SelectComponent<T = any> implements ControlValueAccessor {
  @Input() placeholder = 'Selecione';
  @Input() size: SelectSize = 'md';
  @Input() options: SelectOption<T>[] = [];
  @Input() invalid = false;
  @Input() class = '';

  protected open = signal(false);
  protected value = signal<T | null>(null);
  protected disabled = signal(false);

  protected selectedLabel = computed(() => {
    const selected = this.options.find((o) => o.value === this.value());
    return selected?.label ?? null;
  });

  protected triggerClasses = computed(() =>
    cn(
      SELECT_TRIGGER_BASE,
      SELECT_TRIGGER_SIZES[this.size],
      this.invalid ? SELECT_STATES.error : SELECT_STATES.default,
      this.disabled() && 'opacity-50 pointer-events-none',
      this.class,
    ),
  );

  protected panelClasses = SELECT_PANEL;

  private onChange = (_: any) => {};
  private onTouched = () => {};

  toggle() {
    if (this.disabled()) return;
    this.open.update((v) => !v);
  }

  select(option: SelectOption<T>) {
    if (option.disabled) return;

    this.value.set(option.value);
    this.onChange(option.value);
    this.onTouched();
    this.open.set(false);
  }

  writeValue(value: T): void {
    this.value.set(value);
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

  @HostListener('document:click', ['$event'])
  onOutsideClick(event: MouseEvent) {
    const target = event.target;
    if (!(target instanceof Element)) {
      this.open.set(false);
      return;
    }

    if (!target.closest('ui-select')) {
      this.open.set(false);
    }
  }
}
