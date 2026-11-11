import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "../Login.jsx";
import { renderWithProviders } from "../../test/test-utils.jsx";

describe("Login Page", () => {
  it("renders form inputs and handles terms validation", async () => {
    const user = userEvent.setup();
    const alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});

    renderWithProviders(<Login />);

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    expect(emailInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();

    await user.type(emailInput, "player@example.com");
    await user.type(passwordInput, "secret123");

    const submitBtn = screen.getByRole("button", { name: /^login$/i });
    await user.click(submitBtn);

    expect(alertMock).toHaveBeenCalledWith("Please accept Terms & conditions");
    alertMock.mockRestore();
  });

  it("displays error message from Redux state when login fails", () => {
    renderWithProviders(<Login />, {
      preloadedState: {
        auth: {
          user: null,
          isAuthenticated: false,
          loading: false,
          error: "Invalid email or password",
        },
      },
    });

    expect(screen.getByText("Invalid email or password")).toBeInTheDocument();
  });
});
