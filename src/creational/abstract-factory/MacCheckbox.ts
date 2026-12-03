import type { Checkbox } from './Checkbox';

export class MacCheckbox implements Checkbox {
  paint(): string {
    return 'Painting a Mac-style Checkbox';
  }
}
