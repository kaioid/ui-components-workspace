export interface DialogConfig {
  size?: 'sm' | 'md' | 'lg';
  closeOnBackdrop?: boolean;
}

export interface DialogResult<T = any> {
  data?: T;
}
