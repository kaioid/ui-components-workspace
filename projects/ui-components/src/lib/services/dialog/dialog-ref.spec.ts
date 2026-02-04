import { firstValueFrom } from 'rxjs';
import { DialogRef } from './dialog-ref';

describe('DialogRef', () => {
  it('emits null by default and completes', async () => {
    const ref = new DialogRef<string>();

    const complete = vi.fn();
    ref.afterClosed().subscribe({ complete });

    const valuePromise = firstValueFrom(ref.afterClosed());
    ref.close();

    await expect(valuePromise).resolves.toBeNull();
    expect(complete).toHaveBeenCalled();
  });

  it('emits provided result', async () => {
    const ref = new DialogRef<string>();
    const valuePromise = firstValueFrom(ref.afterClosed());

    ref.close('ok');
    await expect(valuePromise).resolves.toBe('ok');
  });
});
