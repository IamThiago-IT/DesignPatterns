import type { GUIFactory } from './GUIFactory';
import type { Button } from './Button';
import type { Checkbox } from './Checkbox';
import { MacButton } from './MacButton';
import { MacCheckbox } from './MacCheckbox';

export class MacFactory implements GUIFactory {
  createButton(): Button {
    return new MacButton();
  }
  createCheckbox(): Checkbox {
    return new MacCheckbox();
  }
}
