import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readdirSync } from "node:fs";
const guides = readdirSync("src/guides", { recursive: true })
  .filter((f) => f.endsWith(".md"))
  .map(
    (f) =>
      "/docs/md/" +
      (f.includes("/") || f.includes("\\") ? "" : "Docs---") +
      f.slice(0, -3).replace(/[\\/]/, "---"),
  );
const products = guides
  .filter((g) => g.endsWith("---Docs"))
  .map((g) => "/plugins/" + g.split("---").at(-2));
const routes = [
  "/",
  "/plugins",
  "/docs",
  "/changelogs",
  "/about",
  "/support",
  ...products,
  ...guides,
];
test("route inventory, internal links, images, layout and accessibility", async ({
  page,
}, info) => {
  const errors = [],
    issues = {},
    found = new Set();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  for (const route of routes) {
    await page.goto("./#" + route);
    await page.locator("main h1").first().waitFor();
    const data = await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.decode()));
      return {
        title: document.title,
        h1: document.querySelectorAll("main h1").length,
        overflow: document.documentElement.scrollWidth > innerWidth,
        links: [...document.links].map((a) => a.getAttribute("href")),
      };
    });
    expect.soft(data.h1, route).toBe(1);
    expect.soft(data.overflow, route).toBe(false);
    expect.soft(data.title, route).not.toContain("Page not found");
    for (const url of data.links) {
      if (!url.startsWith("#/")) continue;
      const target = url.slice(1).split("?")[0];
      found.add(target);
      if (!routes.includes(target)) errors.push(route + " -> " + target);
    }
    if (info.project.name === "Chrome") {
      const { violations } = await new AxeBuilder({ page }).analyze();
      for (const v of violations) {
        const result = (issues[v.id] ??= {
          count: 0,
          example: route,
          details: v.nodes[0].failureSummary,
          element: v.nodes[0].html.slice(0, 110),
        });
        result.count++;
      }
    }
    if (info.project.name === "WebKit" && route.startsWith("/docs/md/")) {
      const picker = page.locator('select[aria-label="Release version"]');
      if (await picker.count()) {
        const versions = await picker.locator("option").allTextContents();
        for (const v of versions.slice(1)) {
          await picker.selectOption({ label: v });
          await expect(page.locator("article h2")).toHaveCount(1);
          await expect(page.locator("article h2")).toContainText(v);
        }
        await picker.selectOption({ label: "All versions" });
        await expect(page.locator("article h2")).toHaveCount(
          versions.length - 1,
        );
      }
    }
  }
  expect(errors).toEqual([]);
  expect(routes.filter((r) => !found.has(r) && r !== "/changelogs")).toEqual(
    [],
  );
  expect(issues).toEqual({});
});

test("catalog and general documentation flow", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".product")).toHaveCount(products.length);
  if (!products.length) {
    await expect(page.locator(".availability")).toBeVisible();
    await expect(page.getByRole("searchbox")).toHaveCount(0);
    await expect(page.locator('a[href*="fab.com/listings"]')).toHaveCount(0);
    await page
      .getByText("Installation guide", { exact: false })
      .first()
      .click();
    await expect(page.locator("article h1")).toHaveText("Installation guide");
    await page
      .locator("aside select")
      .selectOption({ label: "Enable the plugin" });
    await page.reload();
    await expect(
      page.getByRole("heading", { name: "Enable the plugin" }),
    ).toBeFocused();
    await page.locator("article a").first().click();
    await expect(page.locator("article h1")).toContainText("Frequently asked");
  }
  await page.goto("./#/docs");
  const input = page.getByRole("searchbox");
  await input.pressSequentially("troubleshooting");
  await expect(page.locator(".rows a")).toHaveCount(1);
  await page.locator(".rows a").click();
  await expect(page.locator("article h1")).toHaveText("Installation guide");
  await page.goBack();
  await expect(input).toHaveValue("troubleshooting");
  await input.fill("no-such-document");
  await page.locator(".reset").click();
  await expect(page.locator(".rows a")).toHaveCount(
    guides.filter((g) => !g.endsWith("---Changelog")).length,
  );
});
test("mobile keyboard navigation, outside dismissal and support", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("./");
  const menu = page.locator(".menu");
  await menu.focus();
  await page.keyboard.press("Enter");

  await expect(page.locator("nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.locator("main").click({ position: { x: 10, y: 500 } });
  await expect(page.locator("nav")).toBeHidden();
  await menu.click();
  await page.locator('nav a[href="#/about"]').click();
  await page.getByRole("link", { name: "Contact us" }).click();
  await expect(page.locator(".email a")).toHaveAttribute(
    "href",
    "mailto:ghilliestudio@gmail.com",
  );
  await expect(page.getByText("Report a bug")).toHaveAttribute(
    "href",
    /^mailto:ghilliestudio@gmail\.com\?subject=Plugin%20bug/,
  );
  await page.locator("header .brand").click();
  await expect(page.locator(".product")).toHaveCount(products.length);
});
test("missing pages have a recovery path", async ({ page }) => {
  for (const path of ["/plugins/missing", "/docs/md/missing", "/missing"]) {
    await page.goto("./#" + path);
    await expect(page.locator("main h1")).toContainText("not found");
    await page.locator("main a").first().click();
    await expect(page.locator("main h1")).not.toContainText("not found");
  }
});
