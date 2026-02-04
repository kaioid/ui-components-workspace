import { Component, Input, computed } from '@angular/core';
import { cn } from '../../utils/class-merge.util';
import { GridAlignItems, GridCols, GridGap, GridJustifyItems } from './grid.types';
import { GRID_ALIGN_ITEMS, GRID_BASE, GRID_COLS, GRID_GAPS, GRID_JUSTIFY_ITEMS } from './grid.variants';

@Component({
  selector: 'ui-grid',
  standalone: true,
  template: `<div [class]="classes()"><ng-content /></div>`,
})
export class GridComponent {
  @Input() cols: GridCols = 1;
  @Input() gap: GridGap = 'md';

  @Input() sm?: GridCols;
  @Input() md?: GridCols;
  @Input() lg?: GridCols;
  @Input() xl?: GridCols;

  @Input() alignItems: GridAlignItems = 'stretch';
  @Input() justifyItems: GridJustifyItems = 'stretch';

  @Input() class = '';

  readonly classes = computed(() =>
    cn(
      GRID_BASE,
      GRID_COLS[this.cols],
      GRID_GAPS[this.gap],
      this.sm && `sm:${GRID_COLS[this.sm]}`,
      this.md && `md:${GRID_COLS[this.md]}`,
      this.lg && `lg:${GRID_COLS[this.lg]}`,
      this.xl && `xl:${GRID_COLS[this.xl]}`,
      GRID_ALIGN_ITEMS[this.alignItems],
      GRID_JUSTIFY_ITEMS[this.justifyItems],
      this.class,
    ),
  );
}
