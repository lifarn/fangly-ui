export interface NavigationItem {
  label: string;
  value: string;
  disabled?: boolean;
  description?: string;
  group?: string;
}
export type NavigationOption = string | NavigationItem;
export function normalize(options: NavigationOption[]): NavigationItem[] {
  return options.map((option) => (typeof option === 'string' ? { label: option, value: option } : option));
}
export function length(value: number | string) {
  return typeof value === 'number' ? value + 'px' : value;
}
