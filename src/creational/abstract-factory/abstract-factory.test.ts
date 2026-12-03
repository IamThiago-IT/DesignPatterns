import { describe, expect, test } from "bun:test";

import type { Button } from "./Button";
import type { Checkbox } from "./Checkbox";
import type { GUIFactory } from "./GUIFactory";
import { clientCode } from "./Client";
import { MacButton } from "./MacButton";
import { MacCheckbox } from "./MacCheckbox";
import { MacFactory } from "./MacFactory";
import { WindowsButton } from "./WindowsButton";
import { WindowsCheckbox } from "./WindowsCheckbox";
import { WindowsFactory } from "./WindowsFactory";

describe("Abstract Factory", () => {
  describe("concrete factories implement the abstract factory", () => {
    test("WindowsFactory satisfies GUIFactory", () => {
      const factory: GUIFactory = new WindowsFactory();
      expect(factory.createButton).toBeInstanceOf(Function);
      expect(factory.createCheckbox).toBeInstanceOf(Function);
    });

    test("MacFactory satisfies GUIFactory", () => {
      const factory: GUIFactory = new MacFactory();
      expect(factory.createButton).toBeInstanceOf(Function);
      expect(factory.createCheckbox).toBeInstanceOf(Function);
    });
  });

  describe("factories create correct product types", () => {
    test("WindowsFactory creates Windows-family products", () => {
      const factory = new WindowsFactory();

      const button = factory.createButton();
      const checkbox = factory.createCheckbox();

      expect(button).toBeInstanceOf(WindowsButton);
      expect(button).not.toBeInstanceOf(MacButton);
      expect(checkbox).toBeInstanceOf(WindowsCheckbox);
      expect(checkbox).not.toBeInstanceOf(MacCheckbox);
    });

    test("MacFactory creates Mac-family products", () => {
      const factory = new MacFactory();

      const button = factory.createButton();
      const checkbox = factory.createCheckbox();

      expect(button).toBeInstanceOf(MacButton);
      expect(button).not.toBeInstanceOf(WindowsButton);
      expect(checkbox).toBeInstanceOf(MacCheckbox);
      expect(checkbox).not.toBeInstanceOf(WindowsCheckbox);
    });

    test("products satisfy the abstract product interfaces", () => {
      const windows = new WindowsFactory();
      const mac = new MacFactory();

      const buttons: Button[] = [windows.createButton(), mac.createButton()];
      const checkboxes: Checkbox[] = [
        windows.createCheckbox(),
        mac.createCheckbox(),
      ];

      for (const button of buttons) {
        expect(button.render).toBeInstanceOf(Function);
      }
      for (const checkbox of checkboxes) {
        expect(checkbox.paint).toBeInstanceOf(Function);
      }
    });

    test("factory methods return new product instances each call", () => {
      const factory = new WindowsFactory();

      expect(factory.createButton()).not.toBe(factory.createButton());
      expect(factory.createCheckbox()).not.toBe(factory.createCheckbox());
    });

    test("products from the same factory belong to the same family", () => {
      for (const factory of [new WindowsFactory(), new MacFactory()]) {
        const buttonFamily = factory.createButton().constructor.name.replace(
          /Button$/,
          "",
        );
        const checkboxFamily = factory
          .createCheckbox()
          .constructor.name.replace(/Checkbox$/, "");

        expect(buttonFamily).toBe(checkboxFamily);
      }
    });
  });

  describe("products work as expected", () => {
    test("Windows products render their Windows-style output", () => {
      expect(new WindowsButton().render()).toBe("Rendering a Windows-style Button");
      expect(new WindowsCheckbox().paint()).toBe(
        "Painting a Windows-style Checkbox",
      );
    });

    test("Mac products render their Mac-style output", () => {
      expect(new MacButton().render()).toBe("Rendering a Mac-style Button");
      expect(new MacCheckbox().paint()).toBe("Painting a Mac-style Checkbox");
    });

    test("a product does not mutate across calls", () => {
      const button = new WindowsButton();

      expect(button.render()).toBe(button.render());
    });
  });

  describe("client code works with any factory", () => {
    test("clientCode produces the family matching the factory", () => {
      expect(clientCode(new WindowsFactory())).toEqual([
        "Rendering a Windows-style Button",
        "Painting a Windows-style Checkbox",
      ]);

      expect(clientCode(new MacFactory())).toEqual([
        "Rendering a Mac-style Button",
        "Painting a Mac-style Checkbox",
      ]);
    });

    test("the same client code runs unchanged for every GUIFactory", () => {
      const factories: GUIFactory[] = [new WindowsFactory(), new MacFactory()];

      for (const factory of factories) {
        const [buttonLine, checkboxLine] = clientCode(factory);
        expect(buttonLine).toBeString();
        expect(checkboxLine).toBeString();
      }
    });
  });

  describe("switching between different factories", () => {
    test("switching factories switches the whole product family", () => {
      let factory: GUIFactory = new WindowsFactory();
      const windowsResult = clientCode(factory);

      factory = new MacFactory();
      const macResult = clientCode(factory);

      expect(windowsResult).not.toEqual(macResult);
      expect(windowsResult.join(" ")).toContain("Windows");
      expect(macResult.join(" ")).toContain("Mac");
    });

    test("switching factories does not leak products across families", () => {
      const windows = new WindowsFactory();
      const mac = new MacFactory();

      expect(windows.createButton()).not.toBeInstanceOf(MacButton);
      expect(windows.createCheckbox()).not.toBeInstanceOf(MacCheckbox);
      expect(mac.createButton()).not.toBeInstanceOf(WindowsButton);
      expect(mac.createCheckbox()).not.toBeInstanceOf(WindowsCheckbox);
    });

    test("a custom factory can be plugged in without touching client code", () => {
      class LinuxButton implements Button {
        render(): string {
          return "Rendering a Linux-style Button";
        }
      }
      class LinuxCheckbox implements Checkbox {
        paint(): string {
          return "Painting a Linux-style Checkbox";
        }
      }
      class LinuxFactory implements GUIFactory {
        createButton(): Button {
          return new LinuxButton();
        }
        createCheckbox(): Checkbox {
          return new LinuxCheckbox();
        }
      }

      expect(clientCode(new LinuxFactory())).toEqual([
        "Rendering a Linux-style Button",
        "Painting a Linux-style Checkbox",
      ]);
    });
  });
});
