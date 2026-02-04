import { TemplateRef } from '@angular/core';

export interface TableColumn<T = any> {
  key: keyof T;
  header: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  cellTemplate?: TemplateRef<{ $implicit: T }>;

  /**
   * Mobile helpers: by default, columns render in the mobile "cards" layout.
   * Use these to hide less important columns or customize the label.
   */
  hideOnMobile?: boolean;
  mobileLabel?: string;
}

export type RowKey<T> = keyof T | ((row: T) => string | number);
