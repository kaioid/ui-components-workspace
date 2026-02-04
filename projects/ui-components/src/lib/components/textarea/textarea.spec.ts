import { TestBed } from '@angular/core/testing';
import { TextAreaComponent } from './textarea';

describe('TextAreaComponent', () => {
  it('calls CVA callbacks on input and blur', () => {
    TestBed.configureTestingModule({ imports: [TextAreaComponent] });
    const fixture = TestBed.createComponent(TextAreaComponent);
    const component = fixture.componentInstance;

    const onChange = vi.fn();
    const onTouched = vi.fn();
    component.registerOnChange(onChange);
    component.registerOnTouched(onTouched);

    fixture.detectChanges();

    const textarea: HTMLTextAreaElement = fixture.nativeElement.querySelector('textarea');
    textarea.value = 'hello';
    textarea.dispatchEvent(new Event('input'));
    textarea.dispatchEvent(new Event('blur'));

    expect(onChange).toHaveBeenCalledWith('hello');
    expect(onTouched).toHaveBeenCalled();
  });

  it('reflects disabled state', () => {
    TestBed.configureTestingModule({ imports: [TextAreaComponent] });
    const fixture = TestBed.createComponent(TextAreaComponent);
    const component = fixture.componentInstance;

    component.setDisabledState(true);
    fixture.detectChanges();

    const textarea: HTMLTextAreaElement = fixture.nativeElement.querySelector('textarea');
    expect(textarea.disabled).toBe(true);
  });
});
