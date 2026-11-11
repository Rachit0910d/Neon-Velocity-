import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LeaderBoards from "../LeaderBoards.jsx";
import { renderWithProviders } from "../../test/test-utils.jsx";

describe("LeaderBoards Page", () => {
  it("renders global leaderboard, podium, and rankings table", () => {
    renderWithProviders(<LeaderBoards />);

    expect(screen.getByText("Global Leaderboard")).toBeInTheDocument();
    expect(screen.getByText("1st Champion")).toBeInTheDocument();
    expect(screen.getByText("2nd Place")).toBeInTheDocument();
    expect(screen.getByText("3rd Place")).toBeInTheDocument();
    expect(screen.getByText("Full Rankings")).toBeInTheDocument();
  });

  it("allows switching sorting tabs without errors", async () => {
    const user = userEvent.setup();
    renderWithProviders(<LeaderBoards />);

    const winsButton = screen.getByRole("button", { name: /^wins$/i });
    const winRateButton = screen.getByRole("button", { name: /^win rate$/i });
    const pointsButton = screen.getByRole("button", { name: /^points$/i });

    await user.click(winsButton);
    expect(winsButton).toHaveClass("bg-cyan-500");

    await user.click(winRateButton);
    expect(winRateButton).toHaveClass("bg-cyan-500");

    await user.click(pointsButton);
    expect(pointsButton).toHaveClass("bg-cyan-500");
  });
});
