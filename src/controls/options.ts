export interface ControlOption {
  label: string;
  value: string;
  disabled?: boolean;
  group?: string;
}
export type Choice = string | ControlOption;
export function optionList(choices: readonly Choice[]): ControlOption[] {
  return choices.map((choice) => (typeof choice === 'string' ? { label: choice, value: choice } : choice));
}
export interface CascadeOption extends ControlOption {
  children?: CascadeOption[];
}
