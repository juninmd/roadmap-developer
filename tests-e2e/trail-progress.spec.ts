import { test, expect } from "@playwright/test";

const trail = "/roadmaps/backend/backend";

test("a phone reader can mark a topic and find it marked later", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(trail);

  const progress = page.getByRole("complementary", {
    name: "Progresso da trilha",
  });
  await expect(progress).toHaveCount(1);
  await expect(progress).toBeInViewport();
  await progress
    .getByRole("button", { name: "Marcar tópicos concluídos" })
    .click();
  await progress.getByRole("checkbox").first().check();
  await expect(progress).toContainText("1 de");

  await page.reload();
  await expect(progress).toContainText("1 de");
});

test("a wide screen keeps the checklist beside the text", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(trail);

  const progress = page.getByRole("complementary", {
    name: "Progresso da trilha",
  });
  await expect(progress).toHaveCount(1);
  await expect(progress.getByRole("checkbox").first()).toBeVisible();
  await expect(progress.getByRole("button")).toHaveCount(0);
});
