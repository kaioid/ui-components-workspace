import { TestBed } from '@angular/core/testing';
import { CheckboxComponent } from './checkbox';

describe('CheckboxComponent', () => {
  it('toggles value on change and emits output', () => {
    TestBed.configureTestingModule({ imports: [CheckboxComponent] });
    const fixture = TestBed.createComponent(CheckboxComponent);
    const component = fixture.componentInstance;

    const onChange = vi.fn();
    component.change.subscribe(onChange);

    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input[type="checkbox"]');
    expect(component.value).toBe(false);

    input.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(component.value).toBe(true);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('does not toggle when disabled', () => {
    TestBed.configureTestingModule({ imports: [CheckboxComponent] });
    const fixture = TestBed.createComponent(CheckboxComponent);
    const component = fixture.componentInstance;

    component.disabled = true;
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input[type="checkbox"]');
    input.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(component.value).toBe(false);
  });

  it('integrates with ControlValueAccessor callbacks', () => {
    TestBed.configureTestingModule({ imports: [CheckboxComponent] });
    const fixture = TestBed.createComponent(CheckboxComponent);
    const component = fixture.componentInstance;

    const onCvaChange = vi.fn();
    const onTouched = vi.fn();
    component.registerOnChange(onCvaChange);
    component.registerOnTouched(onTouched);

    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input[type="checkbox"]');

    input.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(onCvaChange).toHaveBeenCalledWith(true);
    expect(onTouched).toHaveBeenCalled();
  });
});
