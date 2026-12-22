import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PortfolioImage } from "@/components/site/portfolio-image";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function mockScreen(small: boolean) {
  const media = window.matchMedia("(max-width: 1279px)");
  let listener: (() => void) | undefined;
  Object.defineProperty(media, "matches", { configurable: true, value: small });
  vi.spyOn(media, "addEventListener").mockImplementation((_event, callback) => {
    listener = callback as () => void;
  });
  vi.spyOn(window, "matchMedia").mockReturnValue(media);
  return (next: boolean) => {
    Object.defineProperty(media, "matches", { configurable: true, value: next });
    act(() => listener?.());
  };
}

describe("Portfolio photo loading", () => {
  it("loads small-screen photos eagerly without waiting for scroll visibility", () => {
    mockScreen(true);
    render(<PortfolioImage src="/photo.jpg" alt="Marketing workspace" loading="lazy" />);
    expect(screen.getByRole("img", { name: "Marketing workspace" })).toHaveAttribute("loading", "eager");
    expect(screen.getByRole("img", { name: "Marketing workspace" })).toHaveAttribute("decoding", "sync");
  });

  it("keeps desktop photos lazy and preserves the first photo's priority", () => {
    mockScreen(false);
    render(<><PortfolioImage src="/photo.jpg" alt="Workspace" loading="lazy" />
      <PortfolioImage src="/first.jpg" alt="First photo" fetchPriority="high" /></>);
    expect(screen.getByRole("img", { name: "Workspace" })).toHaveAttribute("loading", "lazy");
    expect(screen.getByRole("img", { name: "First photo" })).not.toHaveAttribute("loading");
    expect(screen.getByRole("img", { name: "First photo" })).toHaveAttribute("fetchpriority", "high");
  });

  it("updates photo loading when the screen changes size", () => {
    const resize = mockScreen(false);
    render(<PortfolioImage src="/photo.jpg" alt="Workspace" loading="lazy" />);
    resize(true);
    expect(screen.getByRole("img", { name: "Workspace" })).toHaveAttribute("loading", "eager");
    resize(false);
    expect(screen.getByRole("img", { name: "Workspace" })).toHaveAttribute("loading", "lazy");
  });
});