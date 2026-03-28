import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import UserProfile from "./UserProfile";
import "@testing-library/jest-dom/vitest";

global.fetch = vi.fn();

describe("UserProfile", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("показує індикатор завантаження", () => {
    fetch.mockImplementation(() => new Promise(() => {}));

    render(<UserProfile />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("відображає дані користувача після успішного запиту", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        name: "John Doe",
        email: "john@example.com",
      }),
    });

    render(<UserProfile />);

    expect(await screen.findByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Email: john@example.com")).toBeInTheDocument();
  });

  it("показує повідомлення про помилку", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
    });

    render(<UserProfile />);

    await waitFor(() => {
      expect(screen.getByText(/Error:/)).toBeInTheDocument();
    });
  });
});
