import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function assertNoBlockingA11yViolations(page: import("@playwright/test").Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
    .analyze();
  const blocking = results.violations.filter((v) => ["serious", "critical"].includes(v.impact ?? ""));
  expect(blocking, JSON.stringify(blocking.map((v) => v.id))).toEqual([]);
}

test("J-1 & J-2: goal-based recommendation, clean-slate 1:1 interview, follow-ups, hand-off, and Insights Summary", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("note")).toContainText(/simulation/i);
  await assertNoBlockingA11yViolations(page);

  await page
    .getByLabel(/what is your research goal/i)
    .fill("Testing pricing and enterprise AI governance controls for global CPG deployment");
  await page.getByRole("button", { name: /find executive personas/i }).click();

  await expect(page.getByRole("heading", { name: /recommended executive personas/i })).toBeVisible();
  await page.getByRole("button", { name: /start clean-slate 1:1/i }).first().click();

  await expect(page.getByRole("heading", { name: /1:1 interview/i })).toBeVisible();
  await page.getByLabel(/^ask /i).fill("How do you evaluate enterprise AI governance and pricing ROI?");
  await page.getByRole("button", { name: /send question/i }).click();

  await expect(page.getByText(/audit note:/i)).toBeVisible();
  await assertNoBlockingA11yViolations(page);

  // J-2: Orchestrator follow-ups and confirmed summary
  await page.getByRole("button", { name: /suggest follow-up questions/i }).click();
  await page.getByRole("button", { name: /end & summarize/i }).click();
  await page.getByRole("button", { name: /confirm & save summary/i }).click();
  await expect(page.getByRole("heading", { name: /insights summary/i })).toBeVisible();
});

test("J-3: browse Persona Library and inspect a one-page Profile Card", async ({ page }) => {
  await page.goto("/personas");
  await expect(page.getByRole("heading", { name: /executive persona library/i })).toBeVisible();
  await expect(page.getByText("Dario Amodei")).toBeVisible();
  await assertNoBlockingA11yViolations(page);

  await page.getByRole("link", { name: /profile card/i }).first().click();
  await expect(page.getByText(/simulation profile card/i)).toBeVisible();
  await expect(page.getByRole("heading", { name: /core beliefs/i })).toBeVisible();
  await assertNoBlockingA11yViolations(page);
});

test("J-4: on-demand persona creation enforces explicit confirmation", async ({ page }) => {
  await page.goto("/personas/new");
  await expect(page.getByRole("heading", { name: /add executive persona/i })).toBeVisible();
  await assertNoBlockingA11yViolations(page);

  await page.getByLabel(/public linkedin or x profile/i).fill("https://x.com/satyanadella");
  await page.getByRole("button", { name: /create & register persona/i }).click();
  await expect(page.getByRole("alert")).toContainText(/confirm/i);
});
