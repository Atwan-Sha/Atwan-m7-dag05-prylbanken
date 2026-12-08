import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Prylar from "./Prylar.tsx";
import { prylar } from "../data/prylar.ts";

const ingen = () => {};

describe("Prylar", () => {
  it("har rubriken Prylar att låna (nivå 2)", () => {
    render(<Prylar prylar={prylar} favoriter={[]} onToggleFavorit={ingen} />);
    expect(screen.getByRole("heading", { level: 2, name: "Prylar att låna" })).toBeInTheDocument();
  });
  it("visar ett kort per pryl", () => {
    render(<Prylar prylar={prylar} favoriter={[]} onToggleFavorit={ingen} />);
    expect(screen.getAllByRole("article")).toHaveLength(prylar.length);
  });
  it("visar Inga prylar än. när listan är tom", () => {
    render(<Prylar prylar={[]} favoriter={[]} onToggleFavorit={ingen} />);
    expect(screen.getByText("Inga prylar än.")).toBeInTheDocument();
  });
  it("markerar de prylar vars id finns i favoriter", () => {
    render(<Prylar prylar={prylar} favoriter={[2]} onToggleFavorit={ingen} />);
    expect(screen.getByRole("button", { name: "Favorit: Stege" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Favorit: Borrmaskin" })).toHaveAttribute("aria-pressed", "false");
  });
  it("skickar vidare klick med rätt id", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(<Prylar prylar={prylar} favoriter={[]} onToggleFavorit={onToggle} />);
    await user.click(screen.getByRole("button", { name: "Favorit: Stege" }));
    expect(onToggle).toHaveBeenCalledWith(2);
  });
});
