import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "../Header.jsx";
import { renderWithProviders } from "../../test/test-utils.jsx";

describe("Header Component", () => {
  it("renders the branding and navigation links", () => {
    renderWithProviders(<Header />);

    expect(screen.getByText("Neon Velocity")).toBeInTheDocument();
    expect(screen.getAllByText("Tournaments").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Leaderboard").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Home").length).toBeGreaterThan(0);
  });

  it("toggles the mobile menu on button click", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Header />);

    const toggleButton = screen.getByLabelText("Toggle navigation menu");
    expect(toggleButton).toBeInTheDocument();

    // Click to open
    await user.click(toggleButton);
    expect(screen.getAllByRole("navigation").length).toBeGreaterThan(1);
  });
});
