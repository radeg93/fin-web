export interface MenuItem {
  label: string;
  icon?: string;
  routerLink?: string[];
  children?: MenuItem[];
  expanded?: boolean;
  badge?: string;
  badgeSeverity?: 'success' | 'info' | 'warn' | 'danger';
  visible?: boolean;
  disabled?: boolean;
  separator?: boolean;
}
