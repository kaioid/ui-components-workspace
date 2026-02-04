import { Injectable, signal } from '@angular/core';
import { ToastOptions, ToastType } from '../../components/toast/toast.types';

export interface Toast {
  id: number;
  title?: string;
  message: string;
  type: ToastType;
  duration: number;
  dismissible: boolean;
  pauseOnHover: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private counter = 0;
  readonly toasts = signal<Toast[]>([]);

  private timeouts = new Map<number, ReturnType<typeof setTimeout>>();
  private timeoutState = new Map<number, { remainingMs: number; endAt: number; paused: boolean }>();

  show(message: string, type: ToastType = 'info', options: ToastOptions = {}) {
    const toast: Toast = {
      id: ++this.counter,
      title: options.title,
      message,
      type,
      duration: options.duration ?? 3000,
      dismissible: options.dismissible ?? true,
      pauseOnHover: options.pauseOnHover ?? true,
    };

    this.toasts.update((list) => [...list, toast]);

    this.scheduleAutoDismiss(toast);
  }

  pause(id: number) {
    const toast = this.toasts().find((t) => t.id === id);
    if (!toast || !toast.pauseOnHover) return;

    const timeoutId = this.timeouts.get(id);
    const state = this.timeoutState.get(id);
    if (!timeoutId || !state || state.paused) return;

    clearTimeout(timeoutId);
    this.timeouts.delete(id);

    const now = Date.now();
    const remainingMs = Math.max(0, state.endAt - now);
    this.timeoutState.set(id, { remainingMs, endAt: now + remainingMs, paused: true });
  }

  resume(id: number) {
    const toast = this.toasts().find((t) => t.id === id);
    if (!toast || !toast.pauseOnHover) return;

    const state = this.timeoutState.get(id);
    if (!state || !state.paused) return;

    if (state.remainingMs <= 0) {
      this.remove(id);
      return;
    }

    const now = Date.now();
    const endAt = now + state.remainingMs;
    const timeoutId = setTimeout(() => this.remove(id), state.remainingMs);

    this.timeouts.set(id, timeoutId);
    this.timeoutState.set(id, { remainingMs: state.remainingMs, endAt, paused: false });
  }

  success(message: string, options?: ToastOptions) {
    this.show(message, 'success', options);
  }

  error(message: string, options?: ToastOptions) {
    this.show(message, 'error', options);
  }

  info(message: string, options?: ToastOptions) {
    this.show(message, 'info', options);
  }

  warning(message: string, options?: ToastOptions) {
    this.show(message, 'warning', options);
  }

  remove(id: number) {
    const timeoutId = this.timeouts.get(id);
    if (timeoutId) {
      clearTimeout(timeoutId);
      this.timeouts.delete(id);
    }
    this.timeoutState.delete(id);

    this.toasts.update((list) => list.filter((toast) => toast.id !== id));
  }

  private scheduleAutoDismiss(toast: Toast) {
    if (!Number.isFinite(toast.duration) || toast.duration <= 0) return;

    const now = Date.now();
    const endAt = now + toast.duration;

    const timeoutId = setTimeout(() => this.remove(toast.id), toast.duration);
    this.timeouts.set(toast.id, timeoutId);
    this.timeoutState.set(toast.id, { remainingMs: toast.duration, endAt, paused: false });
  }
}
