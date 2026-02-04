import {
  Injectable,
  ApplicationRef,
  ComponentRef,
  createComponent,
  EnvironmentInjector,
  Injector,
} from '@angular/core';
import { DialogConfig } from './dialog.types';
import { DialogRef } from './dialog-ref';

@Injectable({ providedIn: 'root' })
export class DialogService {
  constructor(
    private appRef: ApplicationRef,
    private injector: EnvironmentInjector,
  ) {}

  open<T>(component: any, config: DialogConfig = {}): DialogRef<T> {
    const dialogRef = new DialogRef<T>();

    const elementInjector = Injector.create({
      providers: [{ provide: DialogRef, useValue: dialogRef }],
      parent: this.injector,
    });

    const componentRef: ComponentRef<any> = createComponent(component, {
      environmentInjector: this.injector,
      elementInjector,
    });

    componentRef.instance.dialogRef = dialogRef;
    componentRef.instance.config = config;

    this.appRef.attachView(componentRef.hostView);

    const domElem = componentRef.location.nativeElement;
    document.body.appendChild(domElem);

    dialogRef.afterClosed().subscribe(() => {
      this.appRef.detachView(componentRef.hostView);
      componentRef.destroy();
    });

    return dialogRef;
  }
}
