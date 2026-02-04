import { Component, inject } from '@angular/core';
import { ToastComponent } from './toast';
import { ToastService } from '../../services/toast/toast.service';

@Component({
  selector: 'ui-toast-container',
  standalone: true,
  imports: [ToastComponent],
  template: `
    <div
      class="pointer-events-none fixed inset-x-0 top-3 z-50 flex flex-col items-center gap-2 px-3 md:inset-x-auto md:right-4 md:top-4 md:items-end md:px-0"
    >
      <div class="flex w-full max-w-sm flex-col gap-2 sm:max-w-md md:w-96">
        @for (toast of service.toasts(); track toast.id) {
          <ui-toast
            [toast]="toast"
            (close)="service.remove(toast.id)"
            (pause)="service.pause(toast.id)"
            (resume)="service.resume(toast.id)"
          />
        }
      </div>
    </div>
  `,
})
export class ToastContainerComponent {
  service = inject(ToastService);
}
