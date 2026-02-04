import { TestBed } from '@angular/core/testing';
import { StackComponent } from './stack';

describe('StackComponent', () => {
  it('applies direction, gap, and wrap classes', () => {
    TestBed.configureTestingModule({ imports: [StackComponent] });
    const fixture = TestBed.createComponent(StackComponent);
    const component = fixture.componentInstance;

    component.direction = 'row';
    component.gap = 'sm';
    component.wrap = true;
    fixture.detectChanges();

    const div: HTMLDivElement = fixture.nativeElement.querySelector('div');
    expect(div.className).toContain('flex');
    expect(div.className).toContain('flex-row');
    expect(div.className).toContain('gap-3');
    expect(div.className).toContain('flex-wrap');
  });
});
