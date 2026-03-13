import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("renders children", () => {
    render(<Button>Save</Button>);
    expect(screen.getByText("Save")).toBeDefined();
  });

  it("calls onClick", () => {
    const fn = vi.fn();
    render(<Button onClick={fn}>Click</Button>);
    fireEvent.click(screen.getByText("Click"));
    expect(fn).toHaveBeenCalledOnce();
  });

  it("is disabled when disabled=true", () => {
    const fn = vi.fn();
    render(<Button disabled onClick={fn}>Nope</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("applies danger variant class", () => {
    render(<Button variant="danger">Del</Button>);
    expect(screen.getByRole("button").className).toContain("dhx-btn-danger");
  });
});
