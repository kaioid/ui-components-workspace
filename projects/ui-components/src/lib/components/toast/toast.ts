import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { Toast } from '../../services/toast/toast.service';

@Component({
  selector: 'ui-toast',
  standalone: true,
  styles: [
    `
      @keyframes ui-toast-in {
        from {
          opacity: 0;
          transform: translateY(-6px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .ui-toast-enter {
        animation: ui-toast-in 160ms ease-out;
      }

      @keyframes ui-toast-progress {
        from {
          transform: scaleX(1);
        }
        to {
          transform: scaleX(0);
        }
      }

      .ui-toast-progress {
        transform-origin: left;
        animation: ui-toast-progress var(--ui-toast-duration-ms) linear forwards;
      }

      .ui-toast-paused .ui-toast-progress {
        animation-play-state: paused;
      }
    `,
  ],
  template: `
    <div
      class="ui-toast-enter pointer-events-auto"
      [class.ui-toast-paused]="isPaused()"
      (mouseenter)="onPause()"
      (mouseleave)="onResume()"
      (focusin)="onPause()"
      (focusout)="onResume()"
      [style.--ui-toast-duration-ms]="toast.duration + 'ms'"
    >
      <div
        class="relative grid min-h-14 grid-cols-[auto,1fr,auto] gap-3 rounded-xl border bg-white px-4 py-3 shadow-lg"
        [class.items-start]="!!toast.title"
        [class.items-center]="!toast.title"
        [class.border-green-200]="toast.type === 'success'"
        [class.border-red-200]="toast.type === 'error'"
        [class.border-blue-200]="toast.type === 'info'"
        [class.border-yellow-200]="toast.type === 'warning'"
        role="status"
        aria-live="polite"
      >
        <div [class.mt-0.5]="!!toast.title">
          <div
            class="flex h-8 w-8 items-center justify-center rounded-lg"
            [class.bg-green-100]="toast.type === 'success'"
            [class.bg-red-100]="toast.type === 'error'"
            [class.bg-blue-100]="toast.type === 'info'"
            [class.bg-yellow-100]="toast.type === 'warning'"
          >
            @switch (toast.type) {
              @case ('success') {
                <svg class="h-4 w-4 text-green-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              }
              @case ('error') {
                <svg class="h-4 w-4 text-red-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                  <path d="M10.3 3.9h3.4L22 20H2L10.3 3.9z" />
                </svg>
              }
              @case ('warning') {
                <svg class="h-4 w-4 text-yellow-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                  <path d="M10.3 3.9h3.4L22 20H2L10.3 3.9z" />
                </svg>
              }
              @default {
                <svg class="h-4 w-4 text-blue-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                  <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                </svg>
              }
            }
          </div>
        </div>

        <div class="min-w-0">
          @if (toast.title) {
            <div class="text-sm font-medium text-gray-900 leading-5">{{ toast.title }}</div>
          }
          <div class="text-sm text-gray-700 leading-5 break-words">
            {{ toast.message }}
          </div>
        </div>

        @if (toast.dismissible) {
          <button
            type="button"
            class="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
            [class.mt-0.5]="!!toast.title"
            (click)="close.emit()"
            aria-label="Fechar"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        }

        @if (toast.duration > 0) {
          <div class="col-span-3 -mx-4 mt-3 h-1 overflow-hidden rounded-b-xl bg-gray-100">
            <div
              class="ui-toast-progress h-full w-full"
              [class.bg-green-500]="toast.type === 'success'"
              [class.bg-red-500]="toast.type === 'error'"
              [class.bg-blue-500]="toast.type === 'info'"
              [class.bg-yellow-500]="toast.type === 'warning'"
            ></div>
          </div>
        }
      </div>
    </div>
  `,
})
export class ToastComponent {
  @Input() toast!: Toast;
  @Output() close = new EventEmitter<void>();
  @Output() pause = new EventEmitter<void>();
  @Output() resume = new EventEmitter<void>();

  readonly isPaused = signal(false);

  onPause() {
    if (!this.toast?.pauseOnHover || this.isPaused()) return;
    this.isPaused.set(true);
    this.pause.emit();
  }

  onResume() {
    if (!this.toast?.pauseOnHover || !this.isPaused()) return;
    this.isPaused.set(false);
    this.resume.emit();
  }
}
