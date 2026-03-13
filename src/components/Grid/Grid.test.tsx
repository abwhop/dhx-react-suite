import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Grid } from "./Grid";

const COLS = [
  { id: "name",  header: "Name"  },
  { id: "score", header: "Score" },
];
const DATA = [
  { id: "1", name: "Alice", score: 95 },
  { id: "2", name: "Bob",   score: 80 },
];

describe("Grid", () => {
  it("renders column headers", () => {
    render(<Grid columns={COLS} data={DATA} />);
    expect(screen.getByText("Name")).toBeDefined();
    expect(screen.getByText("Score")).toBeDefined();
  });

  it("renders row data", () => {
    render(<Grid columns={COLS} data={DATA} />);
    expect(screen.getByText("Alice")).toBeDefined();
    expect(screen.getByText("Bob")).toBeDefined();
  });

  it("shows 'No data' when empty", () => {
    render(<Grid columns={COLS} data={[]} />);
    expect(screen.getByText("No data")).toBeDefined();
  });
});
