import type { Button } from './Button';
import type { Checkbox } from './Checkbox';

export interface GUIFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}
