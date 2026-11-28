import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TestingBanner } from "@/components/layout/TestingBanner";
import { isTestingHostname } from "@/config/constants";

describe("isTestingHostname", () => {
  it("matches terminschleuder.online and www.terminschleuder.online", () => {
    expect(isTestingHostname("terminschleuder.online")).toBe(true);
    expect(isTestingHostname("www.terminschleuder.online")).toBe(true);
    expect(isTestingHostname("WWW.TERMINSCHLEUDER.ONLINE")).toBe(true);
    expect(isTestingHostname("terminschleuder.online.")).toBe(true);
  });

  it("does not match production, localhost, or lookalike hosts", () => {
    expect(isTestingHostname("terminschleuder.de")).toBe(false);
    expect(isTestingHostname("www.terminschleuder.de")).toBe(false);
    expect(isTestingHostname("localhost")).toBe(false);
    expect(isTestingHostname("not-terminschleuder.online")).toBe(false);
    expect(isTestingHostname("")).toBe(false);
  });
});

describe("TestingBanner", () => {
  it("renders a red warning banner on terminschleuder.online", () => {
    render(<TestingBanner hostname="terminschleuder.online" />);
    const banner = screen.getByRole("status", {
      name: /testing environment notice/i,
    });
    expect(banner).toBeInTheDocument();
    expect(banner).toHaveTextContent(/you are on the testing system/i);
    expect(banner.className).toContain("bg-red-600");
  });

  it("renders the banner on www.terminschleuder.online", () => {
    render(<TestingBanner hostname="www.terminschleuder.online" />);
    expect(
      screen.getByText(/you are on the testing system/i),
    ).toBeInTheDocument();
  });

  it("renders nothing on production or local hostnames", () => {
    const { container: prod } = render(
      <TestingBanner hostname="terminschleuder.de" />,
    );
    expect(prod).toBeEmptyDOMElement();

    const { container: local } = render(<TestingBanner hostname="localhost" />);
    expect(local).toBeEmptyDOMElement();
  });
});
