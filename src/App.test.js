import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("keyboard users can skip navigation to the main content", () => {
  render(<App />);
  const skip = screen.getByRole("link", { name: "Preskočiť na obsah" });
  expect(skip).toHaveAttribute("href", "#main-content");
  expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
  expect(screen.getByRole("main")).toHaveAttribute("tabindex", "-1");
});

test("Escape closes the mobile menu and returns keyboard focus to its trigger", () => {
  render(<App />);
  const trigger = screen.getByRole("button", { name: "Otvoriť menu" });
  fireEvent.click(trigger);
  const menu = screen.getByRole("navigation", { name: "Mobilná navigácia" });
  within(menu).getByRole("link", { name: "O nás" }).focus();
  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.queryByRole("navigation", { name: "Mobilná navigácia" })).not.toBeInTheDocument();
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(trigger).toHaveFocus();
});

test("selecting a section closes the mobile menu and preserves its anchor", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Otvoriť menu" }));
  const menu = screen.getByRole("navigation", { name: "Mobilná navigácia" });
  const applications = within(menu).getByRole("link", { name: "Aplikácie" });
  expect(applications).toHaveAttribute("href", "#my-apps");
  fireEvent.click(applications);
  expect(screen.queryByRole("navigation", { name: "Mobilná navigácia" })).not.toBeInTheDocument();
});
