// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { createExpandedLife } from "../game/expanded/origins";
import { finishLife } from "../game/engine";
import { WorldView } from "./WorldView";

afterEach(cleanup);

it("keeps the player's Asura pin while browsing Millis", () => {
  const life = createExpandedLife({ seed: 32, region: "asura" });
  render(<WorldView life={life} />);

  const millis = screen.getByRole("button", { name: "Explore Holy Country of Millis" });
  fireEvent.click(millis);

  expect(millis.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("img", { name: "You are in Asura Kingdom" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Holy Country of Millis" })).toBeTruthy();
});

it("keeps an ended life's last region selected without a current-location pin", () => {
  const life = createExpandedLife({ seed: 32, region: "millis" });
  finishLife(life, "aging");
  render(<WorldView life={life} />);

  expect(screen.getByRole("heading", { name: "Holy Country of Millis" })).toBeTruthy();
  expect(screen.queryByRole("img", { name: /^You are in/ })).toBeNull();
});

it("opens a read-only larger map and restores focus without changing the region", () => {
  render(<WorldView life={null} />);
  // jsdom lacks the modal methods. Chrome verifies focus trapping and Escape.
  const dialog = screen.getByRole<HTMLDialogElement>("dialog", { hidden: true });
  dialog.showModal = () => { dialog.open = true; };
  dialog.close = () => {
    dialog.open = false;
    fireEvent(dialog, new Event("close"));
  };

  const picker = screen.getByRole<HTMLSelectElement>("combobox", { name: "Explore a region" });
  fireEvent.change(picker, { target: { value: "demon" } });
  const opener = screen.getByRole("button", { name: "View larger map" });
  fireEvent.click(opener);

  const readingView = within(screen.getByRole("dialog", { name: "World atlas" }));
  expect(readingView.getByText("Zant Port")).toBeTruthy();
  expect(readingView.getByText("Demon Continent")).toBeTruthy();
  expect(readingView.getAllByRole("button")).toEqual([
    readingView.getByRole("button", { name: "Close map" }),
  ]);

  fireEvent.click(readingView.getByRole("button", { name: "Close map" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(opener);
  expect(picker.value).toBe("demon");
});
