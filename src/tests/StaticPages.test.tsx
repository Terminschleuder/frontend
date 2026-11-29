import { describe, it, expect, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import { HomePage } from "@/pages/HomePage";
import { ImprintPage } from "@/pages/ImprintPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { renderWithProviders } from "./test-utils";
import { TEST_API_URL } from "./handlers";

beforeEach(() => localStorage.clear());

describe("HomePage", () => {
  it("renders the project overview and links to events, cities, and the active API", () => {
    renderWithProviders(<HomePage />);
    expect(
      screen.getByRole("heading", { name: /find events, wherever you are/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /explore events/i }),
    ).toHaveAttribute("href", "/events");
    expect(
      screen.getByRole("link", { name: /browse cities/i }),
    ).toHaveAttribute("href", "/cities");
    expect(
      screen.getByRole("link", { name: /backend \/ admin/i }),
    ).toHaveAttribute("href", `${TEST_API_URL}/admin/`);
    expect(screen.getByText(new RegExp(TEST_API_URL))).toBeInTheDocument();
  });
});

describe("Legal pages", () => {
  it("renders the Imprint / Impressum page", () => {
    renderWithProviders(<ImprintPage />);
    expect(
      screen.getByRole("heading", { name: /imprint \/ impressum/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/§ 5 DDG/i)).toBeInTheDocument();
  });

  it("renders the Privacy Policy / Datenschutzerklärung page", () => {
    renderWithProviders(<PrivacyPage />);
    expect(
      screen.getByRole("heading", {
        name: /privacy policy \/ datenschutzerklärung/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Art\. 13/i)).toBeInTheDocument();
  });
});

describe("Layout chrome", () => {
  it("renders Header without legacy demo badge", () => {
    renderWithProviders(<Header />);
    expect(screen.getByText("terminschleuder")).toBeInTheDocument();
    expect(screen.queryByText(/^demo$/i)).not.toBeInTheDocument();
  });

  it("renders Footer with About, Imprint, and Privacy links", () => {
    renderWithProviders(<Footer />);
    expect(screen.getByRole("link", { name: /about/i })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.getByRole("link", { name: /imprint/i })).toHaveAttribute(
      "href",
      "/imprint",
    );
    expect(screen.getByRole("link", { name: /privacy/i })).toHaveAttribute(
      "href",
      "/privacy",
    );
    expect(screen.queryByText(/demo client/i)).not.toBeInTheDocument();
  });
});
