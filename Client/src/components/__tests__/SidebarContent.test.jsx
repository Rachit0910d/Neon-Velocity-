import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SidebarContent from "../SidebarContent.jsx";
import { renderWithProviders } from "../../test/test-utils.jsx";

describe("SidebarContent Component", () => {
  it("renders all navigation items and defaults when organizer is null", () => {
    renderWithProviders(<SidebarContent />, {
      preloadedState: {
        organizerAuth: { organizer: null, isAuthenticated: false, loading: false },
      },
    });

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Matches")).toBeInTheDocument();
    expect(screen.getByText("Revenue")).toBeInTheDocument();
    expect(screen.getByText("Tournaments")).toBeInTheDocument();
    expect(screen.getByText("Players")).toBeInTheDocument();
    expect(screen.getByText("Organizer")).toBeInTheDocument();
  });

  it("does not crash when clicking links without setSidebarOpen prop", async () => {
    const user = userEvent.setup();
    renderWithProviders(<SidebarContent />, {
      preloadedState: {
        organizerAuth: { organizer: null, isAuthenticated: false, loading: false },
      },
    });

    const matchesLink = screen.getByRole("link", { name: /matches/i });
    // This previously crashed with: ReferenceError: setSidebarOpen is not defined
    await expect(user.click(matchesLink)).resolves.not.toThrow();
  });

  it("calls setSidebarOpen when provided and link is clicked", async () => {
    const user = userEvent.setup();
    const setSidebarOpen = vi.fn();
    renderWithProviders(<SidebarContent setSidebarOpen={setSidebarOpen} />, {
      preloadedState: {
        organizerAuth: {
          organizer: {
            organizerName: "Rachit Saini",
            organizationName: "Nova Esports",
            profileImage: "https://example.com/avatar.jpg",
          },
          isAuthenticated: true,
          loading: false,
        },
      },
    });

    expect(screen.getByText("Rachit Saini")).toBeInTheDocument();
    expect(screen.getByText("Nova Esports")).toBeInTheDocument();

    const matchesLink = screen.getByRole("link", { name: /matches/i });
    await user.click(matchesLink);

    expect(setSidebarOpen).toHaveBeenCalledWith(false);
  });
});
