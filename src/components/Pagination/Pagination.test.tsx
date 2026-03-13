import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Pagination } from "./Pagination";

describe("Pagination", () => {
  it("shows correct range label", () => {
    render(<Pagination total={100} pageSize={10} />);
    expect(screen.getByText(/1–10 of 100/)).toBeDefined();
  });

  it("calls onChange when navigating", () => {
    const fn = vi.fn();
    render(<Pagination total={100} pageSize={10} onChange={fn} />);
    fireEvent.click(screen.getByText("›"));
    expect(fn).toHaveBeenCalledWith(2);
  });
});
