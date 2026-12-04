import type { Checkbox } from './Checkbox';

export class WindowsCheckbox implements Checkbox {
  paint(): string {
    return 'Painting a Windows-style Checkbox';
  }
}
