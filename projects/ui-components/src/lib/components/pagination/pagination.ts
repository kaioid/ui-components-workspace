import { Component, Input, Output, EventEmitter, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationChange } from './pagination.types';
import { cn } from '../../utils/class-merge.util';

@Component({
  selector: 'ui-pagination',
  standalone: true,
  imports: [CommonModule],
  template: `@if (totalPages() > 1) {
    <nav class="flex items-center justify-between gap-3 text-sm">
      <!-- Info -->
      <span class="text-gray-500"> Página {{ page }} de {{ totalPages() }} </span>

      <!-- Controls -->
      <div class="flex items-center gap-1">
        <!-- Prev -->
        <button
          class="rounded-md px-2 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
          [disabled]="page === 1 || disabled"
          (click)="goToPage(page - 1)"
        >
          ‹
        </button>

        <!-- Pages -->
        @for (p of pages(); track p) {
          <button
            class="rounded-md px-3 py-1"
            [class.bg-primary]="p === page"
            [class.text-white]="p === page"
            [class.text-gray-600]="p !== page"
            [class.hover:bg-gray-100]="p !== page"
            [disabled]="disabled"
            (click)="goToPage(p)"
          >
            {{ p }}
          </button>
        }

        <!-- Next -->
        <button
          class="rounded-md px-2 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
          [disabled]="page === totalPages() || disabled"
          (click)="goToPage(page + 1)"
        >
          ›
        </button>
      </div>
    </nav>
  } `,
})
export class PaginationComponent {
  @Input() page = 1;
  @Input() pageSize = 10;
  @Input() totalItems = 0;
  @Input() maxVisiblePages = 5;
  @Input() disabled = false;

  @Output() pageChange = new EventEmitter<PaginationChange>();

  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.totalItems / this.pageSize)));

  readonly pages = computed(() => {
    const total = this.totalPages();
    const half = Math.floor(this.maxVisiblePages / 2);

    let start = Math.max(1, this.page - half);
    let end = Math.min(total, start + this.maxVisiblePages - 1);

    if (end - start + 1 < this.maxVisiblePages) {
      start = Math.max(1, end - this.maxVisiblePages + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  });

  goToPage(page: number) {
    if (this.disabled || page < 1 || page > this.totalPages()) return;

    this.pageChange.emit({
      page,
      pageSize: this.pageSize,
    });
  }
}
