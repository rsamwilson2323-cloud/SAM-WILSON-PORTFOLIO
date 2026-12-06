import { describe, expect, it } from "vitest";
import projects from "@/data/projects.json";
import { profile, skills } from "@/data/profile";
describe("Portfolio content rules", () => {
  it("features exactly the ten requested repositories", () => {
    expect(projects.map((p) => p.repo)).toEqual([
      "NOVA-AI-PA",
      "FormForge-AI",
      "Sam-Cloud-IDE",
      "NexChat",
      "wifi-chat-app",
      "IP-Based-Data-Transfer-Chat",
      "Automatic-Image-Download-From-Web",
      "Emotion-Detection",
      "hospital-management-system",
      "foodiehub-express",
    ]);
  });
  it("retains researched documentation and unique workspace identifiers", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(10);
    for (const p of projects) {
      expect(p.readme.length).toBeGreaterThan(500);
      expect(p.url).toBe(`https://github.com/rsamwilson2323-cloud/${p.repo}`);
    }
  });
  it("uses the supplied WhatsApp contact", () => {
    expect(profile.whatsapp).toBe("https://wa.me/919489303484");
  });
  it("uses the supplied email address", () => {
    expect(profile.email).toBe("rsamwilson2323@gmail.com");
  });
  it("does not invent proficiency percentages", () => {
    expect(skills.every((group) => group.items.every((item) => !item.includes("%")))).toBe(true);
  });
});
