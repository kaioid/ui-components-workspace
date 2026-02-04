import { TestBed } from '@angular/core/testing';
import { ModalComponent } from './modal';

describe('ModalComponent', () => {
  it('does not render when open=false', () => {
    TestBed.configureTestingModule({ imports: [ModalComponent] });
    const fixture = TestBed.createComponent(ModalComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.fixed.inset-0')).toBeFalsy();
  });

  it('renders and emits close when clicking backdrop', () => {
    TestBed.configureTestingModule({ imports: [ModalComponent] });
    const fixture = TestBed.createComponent(ModalComponent);
    const component = fixture.componentInstance;

    const onClose = vi.fn();
    component.close.subscribe(onClose);

    component.open = true;
    fixture.detectChanges();

    const backdrop: HTMLDivElement | null = fixture.nativeElement.querySelector(
      'div.absolute.inset-0.bg-black\\/40',
    );
    expect(backdrop).toBeTruthy();

    backdrop!.click();
    expect(onClose).toHaveBeenCalled();
  });
});
