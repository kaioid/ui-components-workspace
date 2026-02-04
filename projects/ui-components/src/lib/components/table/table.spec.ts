import { TestBed } from '@angular/core/testing';
import { TableComponent } from './table';

describe('TableComponent', () => {
  it('toggles row selection and emits selected keys', () => {
    TestBed.configureTestingModule({ imports: [TableComponent] });
    const fixture = TestBed.createComponent(TableComponent<{ id: number; name: string }>);
    const component = fixture.componentInstance;

    component.columns = [
      { key: 'id', header: 'ID' },
      { key: 'name', header: 'Name' },
    ];
    component.data = [
      { id: 1, name: 'A' },
      { id: 2, name: 'B' },
    ];
    component.selectable = true;
    component.rowKey = (row) => row.id;
    component.selectedKeys = [];

    const onSelectionChange = vi.fn();
    component.selectionChange.subscribe(onSelectionChange);

    fixture.detectChanges();

    component.toggleRow(component.data[0]);
    expect(onSelectionChange).toHaveBeenCalledWith([1]);

    component.selectedKeys = [1];
    component.toggleRow(component.data[0]);
    expect(onSelectionChange).toHaveBeenCalledWith([]);
  });

  it('toggleAll emits all keys and then clears', () => {
    TestBed.configureTestingModule({ imports: [TableComponent] });
    const fixture = TestBed.createComponent(TableComponent<{ id: number; name: string }>);
    const component = fixture.componentInstance;

    component.columns = [
      { key: 'id', header: 'ID' },
      { key: 'name', header: 'Name' },
    ];
    component.data = [
      { id: 1, name: 'A' },
      { id: 2, name: 'B' },
    ];
    component.selectable = true;
    component.rowKey = 'id';

    const onSelectionChange = vi.fn();
    component.selectionChange.subscribe(onSelectionChange);

    fixture.detectChanges();

    component.selectedKeys = [];
    component.toggleAll();
    expect(onSelectionChange).toHaveBeenCalledWith([1, 2]);

    component.selectedKeys = [1, 2];
    component.toggleAll();
    expect(onSelectionChange).toHaveBeenCalledWith([]);
  });
});
