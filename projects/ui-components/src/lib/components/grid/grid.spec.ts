import { TestBed } from '@angular/core/testing';
import { GridComponent } from './grid';

describe('GridComponent', () => {
  it('builds responsive grid classes', () => {
    TestBed.configureTestingModule({ imports: [GridComponent] });
    const fixture = TestBed.createComponent(GridComponent);
    const component = fixture.componentInstance;

    component.cols = 2;
    component.gap = 'lg';
    component.md = 4;
    fixture.detectChanges();

    const div: HTMLDivElement = fixture.nativeElement.querySelector('div');
    expect(div.className).toContain('grid');
    expect(div.className).toContain('grid-cols-2');
    expect(div.className).toContain('gap-6');
    expect(div.className).toContain('md:grid-cols-4');
  });
});
