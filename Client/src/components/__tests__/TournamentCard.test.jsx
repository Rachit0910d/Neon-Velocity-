import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { TournamentCard } from "../TournamentCard.jsx";
import { renderWithProviders } from "../../test/test-utils.jsx";

const mockTournament = {
  id: "t-101",
  name: "Cyber Clash Championship",
  game: "Valorant",
  image: "https://example.com/test.jpg",
  status: "live",
  prize: "$25,000",
  participants: 64,
  maxParticipants: 128,
  startDate: "2026-10-15T00:00:00.000Z",
  region: "North America",
};

describe("TournamentCard Component", () => {
  it("renders tournament details correctly", () => {
    renderWithProviders(<TournamentCard tournament={mockTournament} />);

    expect(screen.getByText("Cyber Clash Championship")).toBeInTheDocument();
    expect(screen.getByText("Valorant")).toBeInTheDocument();
    expect(screen.getByText("$25,000")).toBeInTheDocument();
    expect(screen.getByText("64/128")).toBeInTheDocument();
    expect(screen.getByText("North America")).toBeInTheDocument();
    expect(screen.getByText("● LIVE")).toBeInTheDocument();
  });

  it("links to the correct tournament details page", () => {
    renderWithProviders(<TournamentCard tournament={mockTournament} />);

    const link = screen.getByRole("link", { name: /view details/i });
    expect(link).toHaveAttribute("href", "/tournaments/t-101");
  });
});
