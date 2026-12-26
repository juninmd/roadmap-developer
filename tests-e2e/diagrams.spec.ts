import { test, expect } from "@playwright/test";

for (const colorScheme of ["light", "dark"] as const) {
  test(`trail diagram shows every label in full (${colorScheme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/roadmaps/general/common");
    await expect(page.locator(".mermaid svg .node").first()).toBeVisible();

    const labels = await page
      .locator(".mermaid svg .node foreignObject")
      .evaluateAll((nodes) =>
        nodes.map((node) => ({
          text: node.textContent?.trim(),
          room: Number(node.getAttribute("height")),
          needed: node.firstElementChild?.scrollHeight ?? 0,
        })),
      );

    expect(labels.length).toBeGreaterThan(0);
    expect(labels.filter((l) => l.needed > l.room + 1)).toEqual([]);
  });
}
