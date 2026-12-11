// Optional: PLAYWRIGHT_MODULE and CHROMIUM_PATH point to a locally available installation.
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");
const { pathToFileURL } = require("node:url");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage({
        viewport: { width: 1280, height: 800 },
      }),
      errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(pathToFileURL(path.resolve("workspace/index.html")).href);
    await page
      .locator("#files")
      .setInputFiles(path.resolve(".agents/examples/content-system"));
    await page.waitForFunction(() =>
      document.querySelector("#summary").textContent.includes("9 batches"),
    );
    await page.getByRole("button", { name: /RUN-001/ }).click();
    assert.match(await page.locator(".topology").innerText(), /NEED-001/);
    await page
      .getByRole("button", { name: "BATCH-001 · investigation" })
      .click();
    await page
      .getByRole("button", { name: /Open .*Content Schema/ })
      .first()
      .click();
    assert.equal(await page.locator("#detail #content-schema").count(), 1);
    await page.locator("[data-view=changes]").click();
    await page.getByRole("button", { name: /CHG-001-content-model/ }).click();
    assert.match(await page.locator("#detail").innerText(), /Recorded lineage/);
    assert.ok(await page.locator(".semantic-card.type-change").count());
    await page.locator("[data-view=evidence]").click();
    assert.ok(
      await page.getByRole("button", { name: /Evidence record/ }).count(),
    );
    await page.locator("[data-view=diagnostics]").click();
    assert.match(await page.locator("#detail").innerText(), /No diagnostics/);
    await page.setViewportSize({ width: 375, height: 812 });
    assert.equal(
      await page
        .locator("body")
        .evaluate((el) => el.scrollWidth <= window.innerWidth),
      true,
    );
    await page.setViewportSize({ width: 1280, height: 800 });
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ade-workspace-"));
    try {
      fs.mkdirSync(path.join(tmp, ".agents"), { recursive: true });
      fs.cpSync(".agents/examples", path.join(tmp, ".agents/examples"), {
        recursive: true,
      });
      fs.mkdirSync(path.join(tmp, "changes/registry"), { recursive: true });
      fs.writeFileSync(
        path.join(tmp, "changes/registry/batches.yaml"),
        "version: '1.5'\nbatches: []\n",
      );
      await page.locator("#files").setInputFiles(tmp);
      await page.waitForFunction(() =>
        document.querySelector("#summary").textContent.includes("0 batches"),
      );
      assert.match(await page.locator("#summary").innerText(), /0 batches/);
      await page.locator("[data-view=changes]").click();
      assert.doesNotMatch(
        await page.locator("#list").innerText(),
        /CHG-001-content-model/,
      );
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
    const live = await browser.newPage();
    await live.addInitScript(() => {
      window.testRevision = 1;
      const tree = {
        kind: "directory",
        name: "live",
        async *entries() {
          yield [
            "changes",
            {
              kind: "directory",
              async *entries() {
                yield [
                  "registry",
                  {
                    kind: "directory",
                    async *entries() {
                      yield [
                        "batches.yaml",
                        {
                          kind: "file",
                          async getFile() {
                            return new File(
                              [
                                `batches:\n  - id: B1\n    agent: spec\n    inputs:\n      - path: changes/CHG-1/change.md\n        heading: Context\n        anchor: context\n        revision: old-revision\n`,
                              ],
                              "batches.yaml",
                              { lastModified: 1 },
                            );
                          },
                        },
                      ];
                    },
                  },
                ];
                yield [
                  "CHG-1",
                  {
                    kind: "directory",
                    async *entries() {
                      yield [
                        "change.md",
                        {
                          kind: "file",
                          async getFile() {
                            return new File(
                              [
                                `# Change\n\n## Context\nRevision ${window.testRevision}`,
                              ],
                              "change.md",
                              { lastModified: window.testRevision },
                            );
                          },
                        },
                      ];
                    },
                  },
                ];
              },
            },
          ];
        },
      };
      window.showDirectoryPicker = async () => tree;
    });
    await live.goto(pathToFileURL(path.resolve("workspace/index.html")).href);
    await live.locator("#directory").click();
    await live.waitForFunction(() =>
      document.querySelector("#summary").textContent.includes("1 Changes"),
    );
    await live.locator("[data-view=batches]").click();
    await live.locator("#list button").first().click();
    await live.getByRole("button", { name: /Open .*Context/ }).click();
    assert.match(
      await live.locator("#detail").innerText(),
      /Historical revision unavailable/,
    );
    await live
      .getByRole("button", { name: "Open current version instead" })
      .click();
    assert.match(
      await live.locator("#status").innerText(),
      /not historical revision/,
    );
    await live.locator("[data-view=changes]").click();
    await live.locator("#list button").first().click();
    assert.match(await live.locator("#detail").innerText(), /Revision 1/);
    await live.evaluate(() => {
      window.testRevision = 2;
    });
    await live.locator("#refresh").click();
    await live.waitForFunction(() =>
      document.querySelector("#status").textContent.includes("1 changed"),
    );
    assert.match(await live.locator("#detail").innerText(), /Revision 2/);
    assert.equal(
      await live
        .locator("[data-view=changes]")
        .evaluate((el) => el.classList.contains("active")),
      true,
    );
    await live.close();
    assert.deepEqual(errors, []);
    console.log(
      "Chromium checks passed: directory selection, section navigation, topology, lineage, evidence, diagnostics, responsive layout, historical warning, refresh and example isolation.",
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
