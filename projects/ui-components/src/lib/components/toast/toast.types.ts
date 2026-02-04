export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastOptions {
  title?: string;
  duration?: number; // ms
  dismissible?: boolean;
  pauseOnHover?: boolean;
}
