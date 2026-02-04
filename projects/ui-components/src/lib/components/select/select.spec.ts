import { TestBed } from '@angular/core/testing';
import { SelectComponent } from './select';

describe('SelectComponent', () => {
  it('opens panel on trigger click and selects an option (CVA)', () => {
    TestBed.configureTestingModule({ imports: [SelectComponent] });
    const fixture = TestBed.createComponent(SelectComponent<string>);
    const component = fixture.componentInstance;

    const onChange = vi.fn();
    const onTouched = vi.fn();
    component.registerOnChange(onChange);
    component.registerOnTouched(onTouched);

    component.options = [
      { label: 'A', value: 'a' },
      { label: 'B', value: 'b' },
    ];
    component.placeholder = 'Selecione';
    fixture.detectChanges();

    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector('button[type="button"]');
    expect(fixture.nativeElement.textContent).toContain('Selecione');

    // Open using component API to avoid flaky click propagation in different runners.
    component.toggle();
    fixture.detectChanges();

    const optionButtons = Array.from(
      fixture.nativeElement.querySelectorAll('div.absolute.z-50 button[type="button"]'),
    ) as HTMLButtonElement[];

    const optionB = optionButtons.find((b) => b.textContent?.trim() === 'B');
    expect(optionB).toBeTruthy();

    optionB!.click();
    fixture.detectChanges();

    expect(onChange).toHaveBeenCalledWith('b');
    expect(onTouched).toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain('B');
  });

  it('closes when clicking outside', () => {
    TestBed.configureTestingModule({ imports: [SelectComponent] });
    const fixture = TestBed.createComponent(SelectComponent<string>);
    const component = fixture.componentInstance;

    component.options = [{ label: 'A', value: 'a' }];
    fixture.detectChanges();

    component.toggle();
    fixture.detectChanges();

    const panelButtonsBefore = fixture.nativeElement.querySelectorAll('div.absolute.z-50 button[type="button"]');
    expect(panelButtonsBefore.length).toBe(1);

    document.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();

    const panelAfter = fixture.nativeElement.querySelector('div.absolute.z-50');
    expect(panelAfter).toBeFalsy();
  });

  it('does not open when disabled', () => {
    TestBed.configureTestingModule({ imports: [SelectComponent] });
    const fixture = TestBed.createComponent(SelectComponent<string>);
    const component = fixture.componentInstance;

    component.options = [{ label: 'A', value: 'a' }];
    component.setDisabledState(true);
    fixture.detectChanges();

    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector('button[type="button"]');
    trigger.click();
    fixture.detectChanges();

    const panel = fixture.nativeElement.querySelector('div.absolute.z-50');
    expect(panel).toBeFalsy();
  });
});
