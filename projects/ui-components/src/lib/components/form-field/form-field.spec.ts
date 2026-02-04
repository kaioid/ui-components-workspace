import { TestBed } from '@angular/core/testing';
import { FormFieldComponent } from './form-field';

describe('FormFieldComponent', () => {
  it('renders label and required indicator only when required=true', () => {
    TestBed.configureTestingModule({ imports: [FormFieldComponent] });
    const fixture = TestBed.createComponent(FormFieldComponent);

    fixture.detectChanges();
    fixture.componentRef.setInput('label', 'Nome');
    fixture.componentRef.setInput('required', false);
    fixture.detectChanges();

    const labelEl: HTMLLabelElement = fixture.nativeElement.querySelector('label');
    expect(labelEl.textContent).toContain('Nome');
    const star = labelEl.querySelector('span.text-red-500') as HTMLSpanElement | null;
    expect(star).toBeFalsy();

    fixture.componentRef.setInput('required', true);
    fixture.detectChanges();
    const starAfter = fixture.nativeElement.querySelector('label span.text-red-500') as HTMLSpanElement | null;
    expect(starAfter).toBeTruthy();
    expect(starAfter!.textContent?.trim()).toBe('*');
  });

  it('shows hint when not in error state and shows error when status=error', () => {
    TestBed.configureTestingModule({ imports: [FormFieldComponent] });
    const fixture = TestBed.createComponent(FormFieldComponent);

    fixture.detectChanges();
    fixture.componentRef.setInput('hint', 'Dica');
    fixture.componentRef.setInput('status', 'default');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Dica');

    fixture.componentRef.setInput('status', 'error');
    fixture.componentRef.setInput('error', 'Obrigatório');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Obrigatório');
    expect(fixture.nativeElement.textContent).not.toContain('Dica');
  });
});
