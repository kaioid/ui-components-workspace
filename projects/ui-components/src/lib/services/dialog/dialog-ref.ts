import { Subject } from 'rxjs';

export class DialogRef<T = any> {
  private closed$ = new Subject<T | null>();

  close(result?: T) {
    this.closed$.next(result ?? null);
    this.closed$.complete();
  }

  afterClosed() {
    return this.closed$.asObservable();
  }
}
