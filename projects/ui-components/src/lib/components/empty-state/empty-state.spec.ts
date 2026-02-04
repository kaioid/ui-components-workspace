import { TestBed } from '@angular/core/testing';
import { EmptyStateComponent } from './empty-state';

describe('EmptyStateComponent', () => {
  it('renders title and description', () => {
    TestBed.configureTestingModule({ imports: [EmptyStateComponent] });
    const fixture = TestBed.createComponent(EmptyStateComponent);
    const component = fixture.componentInstance;

    component.title = 'Nada aqui';
    component.description = 'Sem resultados';
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Nada aqui');
    expect(fixture.nativeElement.textContent).toContain('Sem resultados');
  });
});
