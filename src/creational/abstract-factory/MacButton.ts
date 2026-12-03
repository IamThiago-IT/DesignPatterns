import type { Button } from './Button';

export class MacButton implements Button {
  render(): string {
    return 'Rendering a Mac-style Button';
  }
}
