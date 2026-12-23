/*
 * File: __tests__/rendering.cjs
 * Desc: Bounded, offline checks for the public LOG renderer contract.
 * Deps: node:assert/strict, node:path, node:test, playwright.
 * Copyright (c) 2026 Andrés Trujillo [Mateus] @byUwUr
 */
const assert = require("node:assert/strict");
const path = require("node:path");
const test = require("node:test");
const { chromium, firefox, webkit } = require("playwright");
const engine = process.env.BROWSER_ENGINE || "chromium";
assert.ok(["chromium", "firefox", "webkit"].includes(engine), "Unsupported BROWSER_ENGINE");

test("LOG library", { timeout: 30000 }, async (t) => {
  const browser = await { chromium, firefox, webkit }[engine].launch({
    timeout: 10000,
    ...(engine === "chromium" ? { channel: process.env.BROWSER_CHANNEL, executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {})
  });
  t.after(() => browser.close());
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // Load authored files directly; CDN availability is not part of this contract.
  await page.route("**/*", (route) => route.abort());
  // ===== BROWSER FIXTURE =====
  await page.setContent(/* HTML */ `
    <!doctype html>
    <meta charset="UTF-8" />
    <div id="viewer"></div>
  `);
  await page.addStyleTag({ path: path.join(__dirname, "../log.css") });
  await page.addScriptTag({ path: path.join(__dirname, "../log.js") });
  await page.evaluate(() => {
    window.root = document.getElementById("viewer");
  });

  // ===== RENDERING BEHAVIOR =====
  await t.test("parses severity and appends entries in order within its limit", async () => {
    const result = await page.evaluate(async () => {
      const parsed = byLOGviewer.parse("2026-10-30T08:00:00Z [WARNING] slow");
      const logs = byLOGviewer(root, "INFO first", { maxEntries: 2, animations: false });
      await logs.ready;
      await logs.append("WARN second");
      await logs.setOptions({ layout: "stacked", details: false, maxEntries: 2 });
      await logs.append("ERROR third");
      return {
        layout: root.querySelector(".byLOGentries").dataset.layout,
        level: parsed.level,
        message: parsed.message,
        entries: [...root.querySelectorAll(".byLOGmessage")].map((node) => node.textContent)
      };
    });
    assert.deepEqual(result, { layout: "stacked", level: "WARN", message: "slow", entries: ["second", "third"] });
  });

  await t.test("queued batches keep the parser selected at append time", async () => {
    const messages = await page.evaluate(async () => {
      const logs = byLOGviewer(root, [], { parser: (text) => ({ message: "first " + text }) });
      await logs.ready;
      const batch = logs.append(["a", "b"]);
      logs.setOptions({ parser: (text) => ({ message: "next " + text }) });
      await batch;
      await logs.append("c");
      return [...root.querySelectorAll(".byLOGmessage")].map((node) => node.textContent);
    });
    assert.deepEqual(messages, ["first a", "first b", "next c"]);
  });

  await t.test("messages and details keep the log palette under host pre styles", async (t) => {
    const reset = await page.addStyleTag({ content: "pre { color: #111; padding: 1rem; overflow: auto }" });
    t.after(() => reset.evaluate((node) => node.remove()));
    await page.evaluate(() => byLOGviewer(root, [{ message: "line", extra: 1 }], { theme: "dark", animations: false }).ready);
    const ink = await page.locator("#viewer").evaluate((node) => getComputedStyle(node).color);
    for (const selector of [".byLOGmessage", ".byLOGdetails"]) {
      const styles = await page.locator(selector).evaluate((node) => {
        const style = getComputedStyle(node);
        return [style.color, style.paddingTop, style.overflow];
      });
      assert.deepEqual(styles, [ink, "0px", "visible"]);
    }
  });

  await t.test("live appends retain disclosures only for their own entries", async () => {
    const result = await page.evaluate(async () => {
      const logs = byLOGviewer(
        root,
        [
          { message: "old", extra: 1 },
          { message: "keep", extra: 2 }
        ],
        { maxEntries: 2 }
      );
      await logs.ready;
      root.querySelectorAll("details")[1].open = true;
      await logs.append({ message: "new", extra: 3 });
      return [...root.querySelectorAll("details")].map((details) => details.open);
    });
    assert.deepEqual(result, [true, false]);
  });

  await t.test("rejects invalid input and keeps log markup inert", async () => {
    assert.equal(await page.evaluate(() => byLOGviewer(root, 42).ready), false);
    await page.evaluate(() => byLOGviewer(root, '<img src="x" onerror="window.injected=1" />').ready);
    assert.equal(await page.locator("#viewer img").count(), 0);
    assert.match(await page.locator(".byLOGmessage").textContent(), /<img/);
    assert.equal(await page.evaluate(() => window.injected), undefined);
  });

  await t.test("replacement and disposal respect the current instance", async () => {
    const result = await page.evaluate(async () => {
      const old = byLOGviewer(root, "INFO old");
      await old.ready;
      const current = byLOGviewer(root, "INFO current");
      const ready = await current.ready;
      old.destroy();
      const preserved = root.textContent.includes("current");
      current.destroy();
      return { ready, preserved, empty: root.childNodes.length === 0 };
    });
    assert.deepEqual(result, { ready: true, preserved: true, empty: true });
  });

  await t.test("loads a source URL through the public API", async () => {
    const url = "https://files.test/sample";
    await page.route(url, (route) =>
      route.fulfill({
        contentType: "text/plain",
        headers: { "Access-Control-Allow-Origin": "*" },
        body: "INFO example-from-file"
      })
    );
    const displayed = await page.evaluate(async (url) => {
      const viewer = byLOGviewer(root, url);
      const copy = root.querySelector(".byVIEWcopy");
      if (!copy.disabled) throw new Error("Copy enabled before loading");
      const ready = await viewer.ready;
      if (copy.disabled) throw new Error("Copy disabled after loading");
      return ready && root.textContent;
    }, url);
    assert.match(displayed, /example-from-file/);
  });

  await t.test("copy stays unavailable after a failed load and a toolbar rebuild", async () => {
    const url = "https://files.test/missing";
    await page.route(url, (route) => route.fulfill({ status: 404, headers: { "Access-Control-Allow-Origin": "*" } }));
    const ready = await page.evaluate(async (url) => {
      const viewer = byLOGviewer(root, url, { copyButton: false });
      const result = await viewer.ready;
      viewer.setOptions({ copyButton: true });
      return result;
    }, url);
    assert.equal(ready, false);
    assert.equal(await page.locator(".byVIEWcopy").isDisabled(), true);
  });

  await t.test("append preserves the focused detail disclosure", async () => {
    const state = await page.evaluate(async () => {
      const viewer = byLOGviewer(root, [{ message: "first", status: 502 }], { details: true });
      await viewer.ready;
      const summary = root.querySelector("summary");
      summary.click();
      summary.focus();
      await viewer.append({ message: "second" });
      return [document.activeElement === root.querySelector("summary"), root.querySelector("details").open];
    });
    assert.deepEqual(state, [true, true]);
  });

  assert.deepEqual(errors, [], "No uncaught browser errors");
});
