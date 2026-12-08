import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PrylKort from "./PrylKort.tsx";
import type { Pryl } from "../types.ts";

const borrmaskin: Pryl = { id: 1, namn: "Borrmaskin", kategori: "Verktyg", prisPerDag: 40, emoji: "🔧", ledig: true, agare: "Sara" };
const utlanad: Pryl = { ...borrmaskin, id: 3, namn: "Cykelpump", ledig: false };
const ingen = () => {};

describe("PrylKort", () => {
  it("är ett kort med namn som rubrik nivå 3", () => {
    render(<PrylKort pryl={borrmaskin} favorit={false} onToggleFavorit={ingen} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Borrmaskin" })).toBeInTheDocument();
  });
  it("visar kategori, ägare och pris", () => {
    render(<PrylKort pryl={borrmaskin} favorit={false} onToggleFavorit={ingen} />);
    expect(screen.getByText("Verktyg")).toBeInTheDocument();
    expect(screen.getByText("Ägare: Sara")).toBeInTheDocument();
    expect(screen.getByText("40 kr per dag")).toBeInTheDocument();
  });
  it("visar Ledig och aktiv Låna-knapp för en ledig pryl", () => {
    render(<PrylKort pryl={borrmaskin} favorit={false} onToggleFavorit={ingen} />);
    expect(screen.getByText("Ledig")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Låna" })).toBeEnabled();
  });
  it("visar Utlånad och avstängd Låna-knapp för en utlånad pryl", () => {
    render(<PrylKort pryl={utlanad} favorit={false} onToggleFavorit={ingen} />);
    expect(screen.getByText("Utlånad")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Låna" })).toBeDisabled();
  });
  it("har en favoritknapp som inte är nedtryckt när favorit är false", () => {
    render(<PrylKort pryl={borrmaskin} favorit={false} onToggleFavorit={ingen} />);
    expect(screen.getByRole("button", { name: "Favorit: Borrmaskin" })).toHaveAttribute("aria-pressed", "false");
  });
  it("har en nedtryckt favoritknapp när favorit är true", () => {
    render(<PrylKort pryl={borrmaskin} favorit={true} onToggleFavorit={ingen} />);
    expect(screen.getByRole("button", { name: "Favorit: Borrmaskin" })).toHaveAttribute("aria-pressed", "true");
  });
  it("anropar onToggleFavorit med prylens id vid klick", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(<PrylKort pryl={borrmaskin} favorit={false} onToggleFavorit={onToggle} />);
    await user.click(screen.getByRole("button", { name: "Favorit: Borrmaskin" }));
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(onToggle).toHaveBeenCalledWith(1);
  });
});
