import { TestBed } from '@angular/core/testing';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('adds and auto-removes a toast after duration', () => {
    vi.useFakeTimers();
    const service = TestBed.inject(ToastService);

    service.show('hello', 'success', { duration: 1000 });
    expect(service.toasts().length).toBe(1);

    vi.advanceTimersByTime(1000);
    expect(service.toasts().length).toBe(0);
  });

  it('pauses and resumes auto-dismiss', () => {
    vi.useFakeTimers();
    const service = TestBed.inject(ToastService);

    service.show('hello', 'info', { duration: 1000, pauseOnHover: true });
    const id = service.toasts()[0].id;

    vi.advanceTimersByTime(400);
    service.pause(id);

    vi.advanceTimersByTime(2000);
    expect(service.toasts().length).toBe(1);

    service.resume(id);
    vi.advanceTimersByTime(600);
    expect(service.toasts().length).toBe(0);
  });
});
