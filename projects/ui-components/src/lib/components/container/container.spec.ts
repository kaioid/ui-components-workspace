import { TestBed } from '@angular/core/testing';
import { ContainerComponent } from './container';

describe('ContainerComponent', () => {
  it('applies size and padding classes', () => {
    TestBed.configureTestingModule({ imports: [ContainerComponent] });
    const fixture = TestBed.createComponent(ContainerComponent);
    const component = fixture.componentInstance;

    component.size = 'lg';
    component.padding = 'sm';
    component.center = true;

    fixture.detectChanges();
    const div: HTMLDivElement = fixture.nativeElement.querySelector('div');
    expect(div.className).toContain('max-w-screen-lg');
    expect(div.className).toContain('px-4');
    expect(div.className).toContain('mx-auto');
  });
});
