/// <reference types="vite/client" />
import { describe, expect, it } from "vitest";
import cardImage from "../public/social-card.png?inline";
import { pageUrl, shareTags, SITE_NAME, SITE_URL } from "../utils/share-meta";

const content = (tags: ReturnType<typeof shareTags>, key: string) =>
  tags.find(([, attrs]) => attrs.property === key || attrs.name === key)?.[1]
    .content;

describe("pageUrl", () => {
  it("builds the clean public address of each page", () => {
    expect(pageUrl("index.md")).toBe(SITE_URL);
    expect(pageUrl("radar.md")).toBe(`${SITE_URL}radar`);
    expect(pageUrl("roadmaps/qa/qa-testing.md")).toBe(
      `${SITE_URL}roadmaps/qa/qa-testing`,
    );
    expect(pageUrl("guias/index.md")).toBe(`${SITE_URL}guias/`);
  });
});

describe("shareTags", () => {
  const page = {
    relativePath: "radar.md",
    title: "Tech Radar",
    description: "Resumo",
  };

  it("describes the page itself, with an absolute bitmap image", () => {
    const tags = shareTags(page);
    expect(content(tags, "og:title")).toBe("Tech Radar");
    expect(content(tags, "og:description")).toBe("Resumo");
    expect(content(tags, "og:url")).toBe(`${SITE_URL}radar`);
    expect(content(tags, "og:image")).toMatch(/^https:\/\/.+\.png$/);
    expect(content(tags, "twitter:card")).toBe("summary_large_image");
  });

  it("falls back to the site name and skips the not found page", () => {
    expect(content(shareTags({ ...page, title: "" }), "og:title")).toBe(
      SITE_NAME,
    );
    expect(shareTags({ ...page, relativePath: "404.md" })).toEqual([]);
  });

  it("points to a 1200x630 PNG that ships with the site", () => {
    const header = atob(cardImage.split(",")[1].slice(0, 32));
    const uint32 = (at: number) =>
      [0, 1, 2, 3].reduce((sum, i) => sum * 256 + header.charCodeAt(at + i), 0);
    expect(header.slice(1, 4)).toBe("PNG");
    expect([uint32(16), uint32(20)]).toEqual([1200, 630]);
  });
});

describe("home page", () => {
  // Without a title, VitePress names the page after the first heading below the hero
  it("is shared with the site name, not with an inner heading", async () => {
    const { default: home } = await import("../index.md?raw");
    expect(home.split("---")[1]).toContain(`\ntitle: ${SITE_NAME}\n`);
  });
});

describe("trail pages", () => {
  const trails = import.meta.glob<string>("../roadmaps/*/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
  });

  it.each(Object.entries(trails))(
    "%s has its own description",
    (_file, markdown) => {
      const description =
        /^---\ndescription: "(.+)"\n/.exec(markdown)?.[1] ?? "";
      expect(description.length).toBeGreaterThan(40);
      expect(description.length).toBeLessThanOrEqual(160);
    },
  );
});
