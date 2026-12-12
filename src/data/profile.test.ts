import { describe, expect, it } from "vitest";
import { profile } from "./profile";

describe("portfolio profile content", () => {
  it("keeps the requested professional title and hero summary", () => {
    expect(profile.title).toBe("QA Engineer | QA Automation");
    expect(profile.hero.description).toContain("QA Engineer at Wysera since May 2026");
    expect(profile.hero.description).not.toContain("social media");
  });

  it("shows continuous QA experience at Wysera since May 2026", () => {
    expect(profile.experience.map(({ company, role, dates }) => [company, role, dates])).toEqual([
      ["Wysera", "QA Engineer", "May 2026 – Present"],
      ["Connexr Solutions Pvt. Ltd.", "Quality Assurance Analyst", "Jan 2026 – Apr 2026"],
    ]);
  });

  it("lists both internships without requiring downloadable certificate files", () => {
    expect(profile.certifications.map(({ title, organization, dates }) => [title, organization, dates])).toEqual([
      ["Artificial Intelligence Internship", "AIMER Society", "July 18, 2024"],
      ["Machine Learning Internship", "SkillDzire", "December 16, 2024 – April 12, 2025"],
    ]);
    expect(profile.certifications[0]?.details).toBe("120 hours over 8 weeks");
  });

  it("keeps the skills section focused on two or three major skills", () => {
    expect(profile.skills.length).toBeGreaterThanOrEqual(2);
    expect(profile.skills.length).toBeLessThanOrEqual(3);
  });

  it("contains project performance, education, contact links, and resume path", () => {
    expect(profile.projects[1]?.description).toContain("10 animal classes");
    expect(profile.projects[1]?.description).toContain("95% precision");
    expect(profile.projects[1]?.description).toContain("93% F1-score");
    expect(profile.education[0]?.dates).toBe("Nov 2021 – Apr 2026");
    expect(profile.contact.email).toBe("raparlashynesh75@gmail.com");
    expect(profile.contact.mailto).toBe("mailto:raparlashynesh75@gmail.com");
    expect(profile.contact.github).toBe("https://github.com/ShyneshChowdary");
    expect(profile.contact.linkedin).toBe("https://www.linkedin.com/in/shyneshraparla/");
    expect(profile.resume.url).toBe("/Shynesh_Resume.pdf");
  });

  it("uses matching profile values for SEO", () => {
    expect(profile.seo.title).toContain(profile.title);
    expect(profile.seo.description).toContain("test automation");
  });
});