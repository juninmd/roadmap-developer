import { test, expect } from "@playwright/test";

for (const width of [390, 800, 1280]) {
  test(`home logo keeps its shape at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const box = await page.locator(".VPHero .image-src").boundingBox();
    expect(box?.width).toBeGreaterThan(100);
    expect(Math.abs((box?.width ?? 0) - (box?.height ?? 0))).toBeLessThan(1);
  });
}

test("choosing a specialization opens the quiz", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Escolher Especialização" }).click();
  await expect(page).toHaveURL(/\/roadmap#qual-trilha$/);
  await expect(
    page.getByRole("heading", { name: "Qual trilha combina com você?" }),
  ).toBeInViewport();
});
