import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog';
import { DialogService } from './dialog.service';

describe('DialogService + ConfirmDialogComponent (integration)', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    // Ensure no leftovers in DOM between tests.
    document.body.querySelectorAll('ui-confirm-dialog').forEach((el) => el.remove());
  });

  it('opens confirm dialog and resolves with true on confirm', async () => {
    const service = TestBed.inject(DialogService);
    const appRef = TestBed.inject(ApplicationRef);
    const ref = service.open<boolean>(ConfirmDialogComponent);

    appRef.tick();

    const resultPromise = firstValueFrom(ref.afterClosed());

    const host = document.body.querySelector('ui-confirm-dialog');
    expect(host).toBeTruthy();

    const buttons = Array.from(host!.querySelectorAll('button')) as HTMLButtonElement[];
    // Order in template: [Cancelar, Confirmar]
    const confirm = buttons.at(-1);
    expect(confirm).toBeTruthy();

    confirm!.click();
    appRef.tick();
    await expect(resultPromise).resolves.toBe(true);

    // DialogService should remove it from DOM after close
    expect(document.body.querySelector('ui-confirm-dialog')).toBeFalsy();
  });
});
