import { SkeletonComponent } from './skeleton';

describe('SkeletonComponent', () => {
  it('computes line height based on size and variant', () => {
    // Instantiate directly to test pure logic without rendering the template.
    // This avoids ExpressionChangedAfterItHasBeenCheckedError triggered by @if/@for re-evaluation.
    const component = new SkeletonComponent();

    component.variant = 'text';
    component.size = 'sm';
    expect(component.lineHeight).toBe('12px');

    component.variant = 'avatar';
    component.size = 'lg';
    expect(component.lineHeight).toBe('56px');
  });
});
