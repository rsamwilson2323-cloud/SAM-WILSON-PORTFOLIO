import { describe, expect, it } from "vitest";
import { sections } from "@/data/profile";

describe("Portfolio sections", () => {
  it("no longer includes achievements, certifications or events", () => {
    const ids = sections.map((s) => s.id);
    for (const id of ["achievements", "certifications", "events"]) expect(ids).not.toContain(id);
  });
  it("keeps LinkedIn available", () => {
    expect(sections.map((s) => s.id)).toContain("linkedin");
  });
});
