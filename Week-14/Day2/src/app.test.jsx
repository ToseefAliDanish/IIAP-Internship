import { describe, test, expect, vi, beforeEach } from "vitest";

import {
  render,
  screen,
  fireEvent,
  waitFor
} from "@testing-library/react";

import App from "./app";

describe("Airport IT Service Desk UI", () => {

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  test("should display login screen", () => {
    render(<App />);

    expect(
      screen.getByText("IT Service Desk")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Sign In" })
    ).toBeInTheDocument();
  });

  test("should show error for invalid login", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue({
      ok: false,
      json: async () => ({
        message: "Invalid username or password"
      })
    });

    render(<App />);

    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "admin" }
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "wrong" }
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Sign In" })
    );

    expect(
      await screen.findByText("Invalid username or password")
    ).toBeInTheDocument();
  });

  test("should display dashboard after successful login", async () => {
    vi.spyOn(global, "fetch")
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          token: "demo-token"
        })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => []
      });

    render(<App />);

    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "admin" }
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "admin123" }
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Sign In" })
    );

    expect(
      await screen.findByText("Airport IT Dashboard")
    ).toBeInTheDocument();
  });

  test("should create and display a ticket", async () => {
    vi.spyOn(global, "fetch")
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          token: "demo-token"
        })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => []
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 1,
          title: "Printer issue",
          description: "Check-in printer is offline.",
          status: "Open"
        })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          {
            id: 1,
            title: "Printer issue",
            description: "Check-in printer is offline.",
            status: "Open"
          }
        ]
      });

    render(<App />);

    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "admin" }
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "admin123" }
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Sign In" })
    );

    await screen.findByText("Airport IT Dashboard");

    fireEvent.change(screen.getByLabelText("Ticket Title"), {
      target: { value: "Printer issue" }
    });

    fireEvent.change(screen.getByLabelText("Description"), {
      target: { value: "Check-in printer is offline." }
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Create Ticket" })
    );

    await waitFor(() => {
      expect(
        screen.getByText("Printer issue")
      ).toBeInTheDocument();
    });
  });

});