import { TestBed } from '@angular/core/testing';
import { ToastComponent } from './toast';

describe('ToastComponent', () => {
  it('renders message and emits close when dismissible', () => {
    TestBed.configureTestingModule({ imports: [ToastComponent] });
    const fixture = TestBed.createComponent(ToastComponent);
    const component = fixture.componentInstance;

    component.toast = {
      id: 1,
      message: 'Saved',
      type: 'success',
      duration: 0,
      dismissible: true,
      pauseOnHover: true,
    };

    const onClose = vi.fn();
    component.close.subscribe(onClose);

    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Saved');

    const closeButton: HTMLButtonElement | null = fixture.nativeElement.querySelector('button[aria-label="Fechar"]');
    expect(closeButton).toBeTruthy();
    closeButton!.click();
    expect(onClose).toHaveBeenCalled();
  });
});
