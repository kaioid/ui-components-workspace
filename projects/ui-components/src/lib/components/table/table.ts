import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RowKey, TableColumn } from './table.types';
import { CheckboxComponent } from '../checkbox/checkbox';

@Component({
  selector: 'ui-table',
  standalone: true,
  imports: [CommonModule, CheckboxComponent],
  template: `
    <!-- Mobile: cards -->
    @if (mobileAsCards) {
      <div class="md:hidden">
        @if (selectable) {
          <div class="mb-2 flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm">
            <span class="text-muted-foreground">Selecionar tudo</span>
            <ui-checkbox
              [value]="allSelected()"
              [indeterminate]="someSelected()"
              (change)="toggleAll()"
            />
          </div>
        }

        @if (loading) {
          <div class="space-y-3">
            @for (_ of skeletonArray; track $index) {
              <div class="rounded-lg border border-border bg-card p-4">
                <div class="flex items-start justify-between gap-3">
                  <div class="h-4 w-40 rounded bg-muted animate-pulse"></div>
                  <div class="h-4 w-16 rounded bg-muted animate-pulse"></div>
                </div>
                <div class="mt-3 space-y-2">
                  <div class="h-3 w-full rounded bg-muted animate-pulse"></div>
                  <div class="h-3 w-2/3 rounded bg-muted animate-pulse"></div>
                </div>
              </div>
            }
          </div>
        } @else if (data && data.length) {
          <div class="space-y-3">
            @for (row of data; track trackRow(row, $index)) {
              <div
                class="rounded-lg border border-border bg-card p-4"
                [class.bg-muted]="selectable && isSelected(row)"
              >
                @if (selectable) {
                  <div class="mb-3 flex items-center justify-between">
                    <span class="text-xs text-muted-foreground">Selecionado</span>
                    <ui-checkbox [value]="isSelected(row)" (change)="toggleRow(row)" />
                  </div>
                }

                <div class="space-y-2">
                  @for (col of columns; track col.key) {
                    @if (!col.hideOnMobile) {
                      <div class="flex items-start justify-between gap-4">
                        <div class="text-xs font-medium text-muted-foreground">
                          {{ col.mobileLabel ?? col.header }}
                        </div>

                        <div
                          class="text-sm"
                          [class.text-center]="col.align === 'center'"
                          [class.text-right]="col.align === 'right'"
                        >
                          @if (col.cellTemplate) {
                            <ng-container
                              [ngTemplateOutlet]="col.cellTemplate"
                              [ngTemplateOutletContext]="{ $implicit: row }"
                            />
                          } @else {
                            {{ row[col.key] }}
                          }
                        </div>
                      </div>
                    }
                  }
                </div>
              </div>
            }
          </div>
        } @else {
          <div class="rounded-lg border border-border bg-card px-4 py-6 text-center text-sm text-muted-foreground">
            {{ emptyMessage }}
          </div>
        }
      </div>
    }

    <!-- Desktop: table (also used on mobile when mobileAsCards=false) -->
    <div
      class="overflow-x-auto rounded-lg border border-border bg-card text-card-foreground"
      [class.hidden]="mobileAsCards"
      [class.md:block]="mobileAsCards"
    >
      <table class="min-w-full text-sm">
        <thead class="bg-muted text-muted-foreground">
          <tr>
            @if (selectable) {
              <th class="px-4 py-3 w-10">
                <ui-checkbox
                  [value]="allSelected()"
                  [indeterminate]="someSelected()"
                  (change)="toggleAll()"
                />
              </th>
            }

            @for (col of columns; track col.key) {
              <th
                [style.width]="col.width"
                class="px-4 py-3 text-left font-medium"
                [class.text-center]="col.align === 'center'"
                [class.text-right]="col.align === 'right'"
              >
                {{ col.header }}
              </th>
            }
          </tr>
        </thead>

        <tbody>
          <!-- LOADING -->
          @if (loading) {
            @for (_ of skeletonArray; track $index) {
              <tr class="border-t border-border">
                @if (selectable) {
                  <td class="px-4 py-3">
                    <ui-checkbox [disabled]="true" />
                  </td>
                }

                @for (col of columns; track col.key) {
                  <td class="px-4 py-3">
                    <div class="h-4 w-full rounded bg-muted animate-pulse"></div>
                  </td>
                }
              </tr>
            }
          }

          <!-- DATA -->
          @else if (data && data.length) {
            @for (row of data; track trackRow(row, $index)) {
              <tr
                class="border-t border-border hover:bg-muted"
                [class.bg-muted]="selectable && isSelected(row)"
              >
                @if (selectable) {
                  <td class="px-4 py-3">
                    <ui-checkbox [value]="isSelected(row)" (change)="toggleRow(row)" />
                  </td>
                }

                @for (col of columns; track col.key) {
                  <td
                    class="px-4 py-3"
                    [class.text-center]="col.align === 'center'"
                    [class.text-right]="col.align === 'right'"
                  >
                    @if (col.cellTemplate) {
                      <ng-container
                        [ngTemplateOutlet]="col.cellTemplate"
                        [ngTemplateOutletContext]="{ $implicit: row }"
                      />
                    } @else {
                      {{ row[col.key] }}
                    }
                  </td>
                }
              </tr>
            }
          }

          <!-- EMPTY -->
          @else {
            <tr>
              <td
                [attr.colspan]="columns.length + (selectable ? 1 : 0)"
                class="px-4 py-6 text-center text-muted-foreground"
              >
                {{ emptyMessage }}
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableComponent<T = any> {
  @Input({ required: true }) columns!: TableColumn<T>[];
  @Input({ required: true }) data!: T[];

  @Input() emptyMessage = 'Nenhum registro encontrado';
  @Input() loading = false;
  @Input() skeletonRows = 5;

  @Input() selectable = false;
  @Input({ required: false }) rowKey?: RowKey<T>;
  @Input() selectedKeys: Array<string | number> = [];

  /** When true, renders a mobile-friendly card layout below `md` breakpoint. */
  @Input() mobileAsCards = true;

  @Output() selectionChange = new EventEmitter<Array<string | number>>();

  trackRow(row: T, index: number): string | number {
    if (!this.selectable) return index;
    return this.getRowKey(row);
  }

  getRowKey(row: T): string | number {
    if (typeof this.rowKey === 'function') {
      return this.rowKey(row);
    }

    if (typeof this.rowKey === 'string') {
      return (row as any)[this.rowKey];
    }

    throw new Error('rowKey is required when selectable=true');
  }

  isSelected(row: T): boolean {
    if (!this.selectable) return false;
    const key = this.getRowKey(row);
    return this.selectedKeys.includes(key);
  }

  toggleRow(row: T) {
    const key = this.getRowKey(row);

    const next = this.isSelected(row)
      ? this.selectedKeys.filter((k) => k !== key)
      : [...this.selectedKeys, key];

    this.selectionChange.emit(next);
  }

  toggleAll() {
    if (this.allSelected()) {
      this.selectionChange.emit([]);
      return;
    }

    const keys = this.data.map((row) => this.getRowKey(row));
    this.selectionChange.emit(keys);
  }

  allSelected(): boolean {
    if (!this.selectable) return false;
    return this.data?.length > 0 && this.selectedKeys.length === this.data.length;
  }

  someSelected(): boolean {
    if (!this.selectable) return false;
    return this.selectedKeys.length > 0 && !this.allSelected();
  }

  get skeletonArray() {
    return Array.from({ length: this.skeletonRows });
  }
}
