import { TestBed } from '@angular/core/testing';
import { ConfirmDialogComponent } from './confirm-dialog';
import { DialogRef } from '../../services/dialog/dialog-ref';

describe('ConfirmDialogComponent', () => {
  it('closes with false when clicking Cancelar', () => {
    const close = vi.fn();
    TestBed.configureTestingModule({
      imports: [ConfirmDialogComponent],
      providers: [{ provide: DialogRef, useValue: { close } }],
    });

    const fixture = TestBed.createComponent(ConfirmDialogComponent);
    fixture.detectChanges();

    const buttons = Array.from(fixture.nativeElement.querySelectorAll('button')) as HTMLButtonElement[];
    const cancel = buttons.find((b) => (b.textContent ?? '').includes('Cancelar'));
    expect(cancel).toBeTruthy();

    cancel!.click();
    expect(close).toHaveBeenCalledWith(false);
  });

  it('closes with true when clicking Confirmar', () => {
    const close = vi.fn();
    TestBed.configureTestingModule({
      imports: [ConfirmDialogComponent],
      providers: [{ provide: DialogRef, useValue: { close } }],
    });

    const fixture = TestBed.createComponent(ConfirmDialogComponent);
    fixture.detectChanges();

    const buttons = Array.from(fixture.nativeElement.querySelectorAll('button')) as HTMLButtonElement[];
    const confirm = buttons.find((b) => (b.textContent ?? '').includes('Confirmar'));
    expect(confirm).toBeTruthy();

    confirm!.click();
    expect(close).toHaveBeenCalledWith(true);
  });
});
