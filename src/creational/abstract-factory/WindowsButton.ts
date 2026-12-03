import type { Button } from './Button';

export class WindowsButton implements Button {
  render(): string {
    return 'Rendering a Windows-style Button';
  }
}
