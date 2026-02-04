import { TestBed } from '@angular/core/testing';
import { PaginationComponent } from './pagination';

describe('PaginationComponent', () => {
  it('renders pages and emits pageChange', () => {
    TestBed.configureTestingModule({ imports: [PaginationComponent] });
    const fixture = TestBed.createComponent(PaginationComponent);
    const component = fixture.componentInstance;

    component.totalItems = 100;
    component.pageSize = 10;
    component.page = 1;

    const onPageChange = vi.fn();
    component.pageChange.subscribe(onPageChange);

    fixture.detectChanges();

    const buttons = Array.from(fixture.nativeElement.querySelectorAll('button')) as HTMLButtonElement[];
    const page2 = buttons.find((b) => b.textContent?.trim() === '2');
    expect(page2).toBeTruthy();

    page2!.click();
    expect(onPageChange).toHaveBeenCalledWith({ page: 2, pageSize: 10 });
  });

  it('does not render when there is only one page', () => {
    TestBed.configureTestingModule({ imports: [PaginationComponent] });
    const fixture = TestBed.createComponent(PaginationComponent);
    const component = fixture.componentInstance;

    component.totalItems = 9;
    component.pageSize = 10;
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('nav')).toBeFalsy();
  });
});
