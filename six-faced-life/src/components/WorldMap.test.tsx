// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { LanguageProvider } from "../i18n/context";
import { WorldMap } from "./WorldMap";

afterEach(cleanup);

it("labels the four requested landmarks in the atlas alongside six region controls", () => {
  render(<WorldMap selected="asura" onSelect={vi.fn()} />);

  for (const name of ["Fittoa", "Rikarisu", "Zant Port", "Wind Port"]) {
    expect(screen.getByText(name)).toBeTruthy();
  }
  expect(screen.getAllByRole("button", { name: /^Explore / })).toHaveLength(6);
  expect(screen.queryByRole("img", { name: /^You are in/ })).toBeNull();
});

it("shows only the translated current region as a label on the chronicle map", () => {
  render(
    <LanguageProvider language="th">
      <WorldMap selected="ranoa" mode="compact" />
    </LanguageProvider>,
  );

  expect(screen.getByText("อาณาจักรราโนอา")).toBeTruthy();
  expect(screen.queryByText(/Fittoa|ฟิตโตอา|Wind Port|ท่าเรือวินด์/)).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();
});
