import { TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button';

describe('ButtonComponent', () => {
  it('renders a button with variant/size classes', () => {
    TestBed.configureTestingModule({ imports: [ButtonComponent] });
    const fixture = TestBed.createComponent(ButtonComponent);
    const component = fixture.componentInstance;

    component.variant = 'danger';
    component.size = 'lg';
    component.class = 'custom-class';

    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button).toBeTruthy();
    expect(button.disabled).toBe(false);
    expect(button.className).toContain('bg-danger');
    expect(button.className).toContain('h-12');
    expect(button.className).toContain('custom-class');
  });

  it('disables and shows spinner when loading', () => {
    TestBed.configureTestingModule({ imports: [ButtonComponent] });
    const fixture = TestBed.createComponent(ButtonComponent);
    const component = fixture.componentInstance;

    component.loading = true;
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.disabled).toBe(true);
    const spinner = fixture.nativeElement.querySelector('span.animate-spin');
    expect(spinner).toBeTruthy();
  });
});
