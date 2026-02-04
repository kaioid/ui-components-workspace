import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { DialogService } from './dialog.service';
import { DialogRef } from './dialog-ref';
import { DialogConfig } from './dialog.types';

@Component({
  selector: 'ui-dummy-dialog',
  standalone: true,
  template: `<div class="dummy-dialog">Dummy</div>`,
})
class DummyDialogComponent {
  static last: DummyDialogComponent | null = null;

  dialogRef!: DialogRef<string>;
  config!: DialogConfig;

  constructor() {
    DummyDialogComponent.last = this;
  }
}

describe('DialogService', () => {
  beforeEach(() => {
    DummyDialogComponent.last = null;
    TestBed.configureTestingModule({});
  });

  it('creates and appends the dialog component to document.body', () => {
    const service = TestBed.inject(DialogService);

    const dialogRef = service.open<string>(DummyDialogComponent, { size: 'sm' });
    expect(dialogRef).toBeTruthy();

    const el = document.body.querySelector('.dummy-dialog');
    expect(el).toBeTruthy();
    expect(DummyDialogComponent.last?.config).toEqual({ size: 'sm' });
  });

  it('removes the dialog from document.body after close and emits afterClosed value', async () => {
    const service = TestBed.inject(DialogService);

    const dialogRef = service.open<string>(DummyDialogComponent, { size: 'md' });
    expect(document.body.querySelector('.dummy-dialog')).toBeTruthy();

    const resultPromise = firstValueFrom(dialogRef.afterClosed());
    dialogRef.close('ok');

    await expect(resultPromise).resolves.toBe('ok');
    expect(document.body.querySelector('.dummy-dialog')).toBeFalsy();
  });
});
