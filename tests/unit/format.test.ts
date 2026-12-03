import { describe, it, expect } from "vitest";
import { fillTemplate, formatDate } from "@/lib/format";

describe("fillTemplate", () => {
  it("replaces a known key", () => {
    expect(fillTemplate("Hello {name}!", { name: "Giorgio" })).toBe(
      "Hello Giorgio!",
    );
  });

  it("replaces every occurrence of the same key", () => {
    expect(fillTemplate("{name}, {name}: {name}", { name: "Ana" })).toBe(
      "Ana, Ana: Ana",
    );
  });

  it("leaves an unknown {placeholder} untouched", () => {
    expect(fillTemplate("{name} has {count} items", { name: "Ana" })).toBe(
      "Ana has {count} items",
    );
  });

  it("handles numeric values", () => {
    expect(fillTemplate("Count: {count}", { count: 3 })).toBe("Count: 3");
  });
});

describe("formatDate", () => {
  it("formats an ISO date in English", () => {
    expect(formatDate("2026-10-26", "en")).toBe("October 26, 2026");
  });

  it("formats an ISO date in Spanish", () => {
    expect(formatDate("2026-10-26", "es")).toBe("26 de octubre de 2026");
  });
});
