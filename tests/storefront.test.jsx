import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { App } from "../src/main.jsx";

describe("Saundarya storefront", () => {
  beforeEach(() => {
    localStorage.clear();
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn((query) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
    HTMLElement.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("renders the product collection and breadcrumbs", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "Skincare for every body" })).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeTruthy();
    expect(screen.getAllByRole("article")).toHaveLength(4);
  });

  it("filters products by category", () => {
    render(<App />);
    const filters = within(screen.getByRole("group", { name: "Filter products by category" }));

    fireEvent.click(filters.getByRole("button", { name: "Face" }));
    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(screen.getByText("Everyday Serum")).toBeTruthy();
    expect(screen.queryByText("Soft Body Wash")).toBeNull();
  });

  it("moves through the beauty films and returns to the full collection", () => {
    render(<App />);
    const films = within(screen.getByRole("region", { name: "Beauty, in motion." }));
    const filters = within(screen.getByRole("group", { name: "Filter products by category" }));

    expect(films.getByRole("heading", { name: "Care has a texture." })).toBeTruthy();
    fireEvent.click(films.getByRole("button", { name: "Next beauty film" }));
    expect(films.getByRole("heading", { name: "A moment to come back to you." })).toBeTruthy();

    fireEvent.click(filters.getByRole("button", { name: "Face" }));
    fireEvent.click(films.getByRole("button", { name: "Shop the collection" }));
    expect(filters.getByRole("button", { name: "All products" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("searches the collection", () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole("button", { name: "Search products" })[0]);
    fireEvent.change(screen.getByRole("searchbox", { name: "Search the collection" }), {
      target: { value: "serum" },
    });

    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByText("Everyday Serum")).toBeTruthy();
  });

  it("adds products to the bag and updates quantities and subtotal", async () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Add Daily Cleanser to bag" }));

    await waitFor(() => expect(localStorage.getItem("saundarya-bag")).toContain('"daily-cleanser":1'));
    fireEvent.click(screen.getByRole("button", { name: /Open shopping bag/ }));
    const dialog = screen.getByRole("dialog", { name: "Shopping bag" });
    expect(within(dialog).getByText("Daily Cleanser")).toBeTruthy();

    fireEvent.click(within(dialog).getByRole("button", { name: "Add one Daily Cleanser" }));
    expect(within(dialog).getByText("2")).toBeTruthy();
    expect(within(dialog).getAllByText("₹1,380")).toHaveLength(2);
  });
});
