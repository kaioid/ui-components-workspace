import { Component } from '@angular/core';
import { DialogRef } from '../../services/dialog/dialog-ref';
import { ModalComponent } from '../modal/modal';
import { ButtonComponent } from '../button/button';

@Component({
  selector: 'ui-confirm-dialog',
  standalone: true,
  template: `
    <ui-modal [open]="true" (close)="cancel()">
      <h2 class="mb-4 text-lg font-semibold">Confirmar ação</h2>

      <p class="mb-6 text-sm text-gray-600">Tem certeza que deseja continuar?</p>

      <div class="flex justify-end gap-2">
        <ui-button variant="secondary" (click)="cancel()"> Cancelar </ui-button>

        <ui-button variant="danger" (click)="confirm()"> Confirmar </ui-button>
      </div>
    </ui-modal>
  `,
  imports: [ModalComponent, ButtonComponent],
})
export class ConfirmDialogComponent {
  constructor(public dialogRef: DialogRef<boolean>) {}

  confirm() {
    this.dialogRef.close(true);
  }

  cancel() {
    this.dialogRef.close(false);
  }
}
