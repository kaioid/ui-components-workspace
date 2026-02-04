export interface SelectOption<T = any> {
  label: string;
  value: T;
  disabled?: boolean;
}

export type SelectSize = 'sm' | 'md' | 'lg';
