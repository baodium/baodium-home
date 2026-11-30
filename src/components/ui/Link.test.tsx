import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { hrefToString, isExternalHref, Link } from "./Link";

describe("isExternalHref", () => {
  it("treats site-relative paths as internal", () => {
    expect(isExternalHref("/about")).toBe(false);
    expect(isExternalHref("/labs/incidents/larder/checkout-errors")).toBe(false);
    expect(isExternalHref("#main")).toBe(false);
  });

  it("treats other hosts as external", () => {
    expect(isExternalHref("https://www.amazon.com/dp/B0H8KKBJRH")).toBe(true);
    expect(isExternalHref("https://research.ualr.edu/etd/955/")).toBe(true);
  });

  it("treats mailto as external", () => {
    expect(isExternalHref("mailto:baodium@gmail.com")).toBe(true);
  });

  it("treats same-host absolute URLs as internal", () => {
    expect(isExternalHref("https://baodium.com/about")).toBe(false);
  });
});

describe("hrefToString", () => {
  it("stringifies UrlObject", () => {
    expect(hrefToString({ pathname: "/about", hash: "#bio" })).toBe("/about#bio");
  });
});

describe("Link", () => {
  it("renders an external icon only for external hrefs", () => {
    const { rerender, container } = render(<Link href="/about">About</Link>);
    expect(screen.getByRole("link", { name: "About" }).getAttribute("data-external")).toBe(
      "false",
    );
    expect(container.querySelector("[data-external-icon]")).toBeNull();

    rerender(<Link href="https://example.com">Example</Link>);
    expect(
      screen.getByRole("link", { name: /Example/ }).getAttribute("data-external"),
    ).toBe("true");
    expect(container.querySelector("[data-external-icon]")).not.toBeNull();
  });
});
