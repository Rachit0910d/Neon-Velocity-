import { describe, it, expect, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Tournaments from "../Tournaments.jsx";
import { renderWithProviders } from "../../test/test-utils.jsx";

vi.mock("../../api/tournamentApi", () => ({
  getPublicTournaments: vi.fn().mockResolvedValue({
    data: [
      {
        _id: "t-101",
        title: "Cyber Clash Championship",
        game: "Valorant",
        banner: "https://example.com/test.jpg",
        status: "Live",
        prizePool: 25000,
        currency: "USD",
        currentParticipants: 64,
        maxParticipants: 128,
        startDate: "2026-10-15T00:00:00.000Z",
        region: "North America",
      },
    ],
  }),
}));

describe("Tournaments Page", () => {
  it("renders search input and initial tournament list", async () => {
    renderWithProviders(<Tournaments />);

    const searchInput = screen.getByPlaceholderText(/search tournaments by name/i);
    expect(searchInput).toBeInTheDocument();
    expect(
      await screen.findAllByRole("link", { name: /view details/i }),
    ).toHaveLength(1);
  });

  it("filters tournament cards by search query", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Tournaments />);

    const searchInput = screen.getByPlaceholderText(/search tournaments by name/i);

    await screen.findByText("Cyber Clash Championship");

    // Filter by Valorant
    await user.type(searchInput, "Valorant");
    expect(screen.getAllByText(/Valorant/i).length).toBeGreaterThan(0);

    // Filter by nonexistent string
    await user.clear(searchInput);
    await user.type(searchInput, "XYZ_NONEXISTENT_TOURNAMENT_12345");
    await waitFor(() => {
      expect(screen.getByText("No Tournaments Found")).toBeInTheDocument();
    });
  });
});
