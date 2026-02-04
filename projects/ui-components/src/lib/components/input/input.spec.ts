import { TestBed } from '@angular/core/testing';
import { InputComponent } from './input';

describe('InputComponent', () => {
  it('calls CVA callbacks on input and blur', () => {
    TestBed.configureTestingModule({ imports: [InputComponent] });
    const fixture = TestBed.createComponent(InputComponent);
    const component = fixture.componentInstance;

    const onChange = vi.fn();
    const onTouched = vi.fn();
    component.registerOnChange(onChange);
    component.registerOnTouched(onTouched);

    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = 'hello';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));

    expect(onChange).toHaveBeenCalledWith('hello');
    expect(onTouched).toHaveBeenCalled();
  });

  it('reflects disabled state', () => {
    TestBed.configureTestingModule({ imports: [InputComponent] });
    const fixture = TestBed.createComponent(InputComponent);
    const component = fixture.componentInstance;

    component.setDisabledState(true);
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(input.disabled).toBe(true);
  });
});
