import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import playwright from "/Users/malan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.js";

const { chromium, devices } = playwright;

const baseUrl = process.env.QA_BASE_URL ?? "http://localhost:3000";
const outputDir = path.join(process.cwd(), "qa-artifacts");
const localChromiumExecutable =
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ??
  "/Users/malan/Library/Caches/ms-playwright/chromium_headless_shell-1217/chrome-headless-shell-mac-arm64/chrome-headless-shell";

const scenarios = [
  {
    name: "desktop-chromium",
    browserType: chromium,
    viewport: { width: 1440, height: 1100 },
    shots: [
      { name: "home", url: "/" },
      { name: "services", url: "/services" },
      { name: "about", url: "/about" },
      { name: "pricing", url: "/pricing" },
      { name: "start-project", url: "/start-project" },
    ],
  },
  {
    name: "mobile-chromium",
    browserType: chromium,
    device: devices["iPhone 13"],
    shots: [
      { name: "home", url: "/" },
      { name: "services", url: "/services" },
      { name: "pricing", url: "/pricing" },
    ],
  },
];

async function collectLayoutIssues(page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    const overflowNodes = [];

    for (const el of document.querySelectorAll("body *")) {
      if (el.closest(".ticker") || el.classList.contains("skip-link")) continue;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      const rightOverflow = rect.right - window.innerWidth;
      const leftOverflow = 0 - rect.left;

      if (rightOverflow > 2 || leftOverflow > 2) {
        overflowNodes.push({
          tag: el.tagName.toLowerCase(),
          className: (el.className || "").toString().slice(0, 120),
          text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 120),
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
        });
      }
    }

    const sectionIds = ["main", "services-preview", "work-preview", "pricing-preview", "contact"];
    const sections = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return { id, present: false };
      const rect = el.getBoundingClientRect();

      return {
        id,
        present: true,
        top: Math.round(rect.top),
        height: Math.round(rect.height),
      };
    });

    return {
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight,
      },
      document: {
        clientWidth: doc.clientWidth,
        scrollWidth: doc.scrollWidth,
        scrollHeight: doc.scrollHeight,
      },
      bodyDataMenuOpen: document.body.dataset.menuOpen ?? null,
      navToggleVisible: (() => {
        const button = Array.from(document.querySelectorAll("button")).find((node) =>
          (node.getAttribute("aria-label") || "").includes("navigation"),
        );
        if (!(button instanceof HTMLElement)) return false;
        const styles = window.getComputedStyle(button);

        return styles.display !== "none" && styles.visibility !== "hidden";
      })(),
      overflowNodes,
      sections,
    };
  });
}

async function runScenario(scenario) {
  const launchOptions =
    scenario.browserType === chromium
      ? { headless: true, executablePath: localChromiumExecutable }
      : { headless: true };
  const browser = await scenario.browserType.launch(launchOptions);
  const consoleErrors = [];
  const pageErrors = [];

  const context = await browser.newContext(
    scenario.device
      ? {
          ...scenario.device,
          locale: "en-ZA",
          reducedMotion: "reduce",
        }
      : {
          viewport: scenario.viewport,
          locale: "en-ZA",
          deviceScaleFactor: 1,
          reducedMotion: "reduce",
        },
  );

  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });
  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  const shotResults = [];

  for (const shot of scenario.shots) {
    await page.goto(new URL(shot.url, baseUrl).toString(), {
      waitUntil: "networkidle",
      timeout: 30000,
    });

    await page.addStyleTag({
      content:
        "[data-next-badge-root], [data-nextjs-toast], [data-next-mark], #__next-build-watcher { display: none !important; }",
    });

    if (shot.url.includes("#")) {
      const targetId = shot.url.split("#")[1];
      await page.locator(`#${targetId}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
    } else {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    }

    await page.screenshot({
      path: path.join(outputDir, `${scenario.name}-${shot.name}.png`),
    });

    shotResults.push({
      name: shot.name,
      url: page.url(),
      layout: await collectLayoutIssues(page),
    });
  }

  if (scenario.name === "mobile-chromium") {
    await page.goto(new URL("/", baseUrl).toString(), {
      waitUntil: "networkidle",
      timeout: 30000,
    });

    await page.locator('button[aria-controls="primary-menu"]').click();
    await page.locator('[role="dialog"]').waitFor({ state: "visible", timeout: 5000 });
    await page.waitForTimeout(250);

    await page.screenshot({
      path: path.join(outputDir, `${scenario.name}-menu-open.png`),
    });

    const drawerChecks = await page.evaluate(() => ({
      menuOpen: document.body.dataset.menuOpen ?? null,
      visibleLinks: Array.from(
        document.querySelectorAll('[role="dialog"] a'),
      ).map((link) => link.textContent?.trim() ?? ""),
    }));

    await page.locator('[role="dialog"] a[href="/services"]').click();
    await page.waitForTimeout(250);

    shotResults.push({
      name: "menu",
      url: page.url(),
      layout: await collectLayoutIssues(page),
      drawerChecks,
    });
  }

  await context.close();
  await browser.close();

  return {
    name: scenario.name,
    consoleErrors,
    pageErrors,
    shots: shotResults,
  };
}

async function main() {
  await mkdir(outputDir, { recursive: true });

  const results = [];

  for (const scenario of scenarios) {
    results.push(await runScenario(scenario));
  }

  const reportPath = path.join(outputDir, "qa-report.json");
  await writeFile(reportPath, `${JSON.stringify(results, null, 2)}\n`, "utf8");

  console.log(reportPath);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
