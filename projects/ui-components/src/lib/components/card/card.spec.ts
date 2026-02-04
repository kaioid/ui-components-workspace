import { TestBed } from '@angular/core/testing';
import { CardComponent } from './card';

describe('CardComponent', () => {
  it('applies variant and padding classes', () => {
    TestBed.configureTestingModule({ imports: [CardComponent] });
    const fixture = TestBed.createComponent(CardComponent);
    const component = fixture.componentInstance;

    component.variant = 'elevated';
    component.padding = 'lg';
    fixture.detectChanges();

    const div: HTMLDivElement = fixture.nativeElement.querySelector('div');
    expect(div.className).toContain('shadow-lg');
    expect(div.className).toContain('p-6');
  });
});
