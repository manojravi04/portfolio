import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { projects } from "../src/data/projects";

const preview = (page: Page) => page.locator(".details:visible");
const title = (page: Page, name: string) => page.getByRole("link", { name, exact: true });

test("the first project is previewed on load", async ({ page }) => {
  await page.goto("./");
  await expect(preview(page)).toHaveCount(1);
  await expect(preview(page)).toContainText(projects[0].summary);
});

test("hovering previews a project, keeps it, and never navigates or resizes", async ({ page }) => {
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready); // text re-wraps when the font arrives
  const height = await page.locator(".index").evaluate((el) => el.clientHeight);
  for (const project of projects) {
    await title(page, project.name).hover();
    await expect(preview(page)).toHaveCount(1);
    await expect(preview(page)).toContainText(project.summary);
    expect(await page.locator(".index").evaluate((el) => el.clientHeight)).toBe(height);
  }
  await page.mouse.move(0, 0);
  await expect(preview(page)).toContainText(projects.at(-1)!.summary);
  await expect(page).toHaveURL("./");
});

test("tabbing previews each project and reaches its links", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari's Tab key skips links by default");
  await page.goto("./");
  await title(page, projects[0].name).focus();
  for (const project of projects) {
    await expect(title(page, project.name)).toBeFocused();
    await expect(preview(page)).toContainText(project.summary);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: `GitHub: ${project.name}` })).toBeFocused();
    if (project.secondaryLink) await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
  }
});

test("project titles open their GitHub repository", async ({ page }) => {
  await page.route("https://github.com/**", (route) => route.fulfill({ body: "ok" }));
  for (const project of projects) {
    await page.goto("./");
    await title(page, project.name).click();
    await expect(page).toHaveURL(project.githubUrl);
  }
});

test("every image loads", async ({ page }) => {
  await page.goto("./");
  await page.locator("#projects").scrollIntoViewIfNeeded();
  const images = page.locator("img");
  await expect(images).toHaveCount(projects.length + 1);
  for (const image of await images.all()) {
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
});

test("resume is a PDF and email is linked", async ({ page, request }) => {
  await page.goto("./");
  const href = await page.getByRole("link", { name: "Resume (PDF)" }).getAttribute("href");
  const response = await request.get(new URL(href!, page.url()).href);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  await expect(page.getByRole("link", { name: "manojravi04@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:manojravi04@gmail.com",
  );
});

for (const [width, height] of [[320, 700], [375, 812], [390, 844], [720, 450], [768, 1024], [844, 390], [1024, 768], [1440, 900]]) {
  test(`fits and is accessible at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height });
    await page.goto("./");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(preview(page)).toHaveCount(width < 960 ? projects.length : 1);
    for (const link of await page.locator("a:visible:not(.skip-link)").all()) {
      const box = (await link.boundingBox())!;
      expect(Math.min(box.width, box.height), await link.innerText()).toBeGreaterThanOrEqual(43.9);
    }
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test.describe("large touch screen", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 1180, height: 820 } });
  test("shows every project without hovering", async ({ page }) => {
    await page.goto("./");
    await expect(preview(page)).toHaveCount(projects.length);
  });
});

test("reduced motion turns off transitions and smooth scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await expect(page.locator(".active .details")).toHaveCSS("transition-duration", "0s");
});
