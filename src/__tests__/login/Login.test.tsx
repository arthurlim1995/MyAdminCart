import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginPage from "@/screen/login/Login";

const mockNavigation = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockNavigation,
    replace: jest.fn(),
    back: jest.fn(),
  }),
}));

jest.useFakeTimers();

describe("LoginPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useRealTimers();
  });

  it("should render all the fields and button", () => {
    render(<LoginPage />);
    expect(screen.getByLabelText(/email address/i)).toBeTruthy();
    expect(screen.getByLabelText(/password/i)).toBeTruthy();
    expect(screen.getByRole("button", { name: /sign in/i })).toBeTruthy();
  });

  it("should show the website header", () => {
    render(<LoginPage />);
    expect(screen.getByText("MyAdminCart")).toBeTruthy();
  });

  it("should show password field is hidden by default", () => {
    render(<LoginPage />);
    const pwInput = screen.getByLabelText(/password/i);
    expect(pwInput).toHaveAttribute("type", "password");
  });

  it("should show validation error when the email field is empty", async () => {
    render(<LoginPage />);

    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));
    await waitFor(() => {
      expect(screen.getByText(/email is required/i)).toBeTruthy();
    });
  });

  it("should not show error if all field is filled up", async () => {
    render(<LoginPage />);

    await userEvent.type(
      screen.getByLabelText(/email address/i),
      "admin@test.com"
    );
    await userEvent.type(screen.getByLabelText(/password/i), "password123");
    expect(screen.queryByText(/invalid/i)).toBeFalsy();
  });

  it("should navigate to dashboard screen after successful login", async () => {
    const user = userEvent.setup({
      advanceTimers: jest.advanceTimersByTime,
    });

    render(<LoginPage />);

    await user.type(screen.getByLabelText(/email address/i), "admin@test.com");
    await user.type(screen.getByLabelText(/password/i), "password123");

    await user.click(screen.getByRole("button", { name: /sign in/i }));

    jest.runAllTimers();

    await waitFor(() => {
      expect(mockNavigation).toHaveBeenCalledWith("/admin");
    });
  });
});
