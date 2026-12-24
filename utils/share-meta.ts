export const SITE_URL = "https://juninmd.github.io/roadmap-developer/";
export const SITE_NAME = "Roadmap Developer 2026";

type HeadTag = [string, Record<string, string>];

export interface SharedPage {
  relativePath: string;
  title: string;
  description: string;
}

/** Public address of a page: clean URLs, and the folder itself for an index page. */
export function pageUrl(relativePath: string): string {
  return (
    SITE_URL +
    relativePath.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "")
  );
}

/** Tags that chat apps and search engines read. They need absolute URLs and a bitmap image. */
export function shareTags({
  relativePath,
  title,
  description,
}: SharedPage): HeadTag[] {
  if (relativePath === "404.md") return [];
  const url = pageUrl(relativePath);
  return [
    ["link", { rel: "canonical", href: url }],
    ["meta", { property: "og:url", content: url }],
    ["meta", { property: "og:title", content: title || SITE_NAME }],
    ["meta", { property: "og:description", content: description }],
    ["meta", { property: "og:image", content: `${SITE_URL}social-card.png` }],
    ["meta", { property: "og:image:width", content: "1200" }],
    ["meta", { property: "og:image:height", content: "630" }],
    [
      "meta",
      {
        property: "og:image:alt",
        content: "Roadmap Developer 2026: trilhas de estudo em português",
      },
    ],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
  ];
}
