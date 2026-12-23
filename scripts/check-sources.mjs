// 默认只校对目录和引用。只有显式 --online 才在临时上下文访问公开文档。
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const hosts = [
  "developer.apple.com",
  "m3.material.io",
  "fluent2.microsoft.design",
  "carbondesignsystem.com",
  "atlassian.design",
  "ant.design",
  "www.w3.org",
];
const markers = new Map([
  [
    "/design/human-interface-guidelines/accessibility",
    ["macOS 28x28 pt 20x20 pt", "iPadOS 44x44 pt 28x28 pt"],
  ],
  ["/foundations/layout/breakpoints/overview", ["1600dp", "840"]],
  ["/foundations/layout/grids-spacing/density", ["48x48dp"]],
  ["/layout", ["four pixels", "2, 6, and 10"]],
  ["/building-blocks/foundations/spacing/overview/", ["$spacing-13 10 160"]],
  ["/foundations/spacing", ["space.100", "space.025"]],
  ["/docs/spec/layout-cn/", ["1440"]],
  ["/components/grid-cn/", ["24"]],
  ["/TR/WCAG22/", ["Target Size (Minimum)"]],
]);
function permitted(url) {
  return (
    url.protocol === "https:" &&
    !url.username &&
    !url.password &&
    !url.port &&
    hosts.includes(url.hostname)
  );
}
const links = new Set();
const dir = path.join(root, "references");
for (const name of [
  "SKILL.md",
  ...readdirSync(dir)
    .filter((n) => n.endsWith(".md"))
    .map((n) => "references/" + n),
]) {
  const file = path.resolve(root, name);
  const doc = readFileSync(file, "utf8");
  const matches = [...doc.matchAll(/\]\(([^\s)]+)\)/g)];
  if (
    matches.some(([, s]) => s.startsWith("https:")) &&
    !/\d{4}-\d\d-\d\d/.test(doc)
  )
    throw Error("请注明核对日期 " + name);
  for (const [, source] of matches) {
    if (!source.startsWith("https://")) {
      const ref = path.resolve(path.dirname(file), source);
      if (!ref.startsWith(root) || !readFileSync(ref, "utf8").trim())
        throw Error("请检查内部链接 " + name);
      continue;
    }
    const url = new URL(source);
    if (!permitted(url)) throw Error("请检查官方域名 " + name);
    url.hash = "";
    links.add(url.href);
  }
}
const queue = [...links].map((x) => new URL(x));
for (const host of hosts)
  if (!queue.some((u) => u.hostname === host))
    throw Error("缺少官方来源 " + host);
for (const key of markers.keys())
  if (!queue.some((u) => u.pathname === key))
    throw Error("缺少核对条目 " + key);
console.log(hosts.length + " 个域名，" + queue.length + " 个页面");
async function check(browser, url) {
  let page;
  try {
    let body, title;
    if (url.hostname === hosts[0]) {
      const response = await fetch(
        url.href.replace("/design/", "/tutorials/data/design/") + ".json",
        { redirect: "error", signal: AbortSignal.timeout(16000) },
      );
      if (!response.ok) throw Error();
      const data = await response.json();
      title = data.metadata.title;
      const texts = [];
      JSON.stringify(data.primaryContentSections, (k, v) => {
        if (k === "text" && typeof v === "string") texts.push(v);
        return v;
      });
      body = texts.join(" ");
    } else {
      page = await browser.newPage({
        locale: "en-US",
        serviceWorkers: "block",
      });
      await page.route("**/*", (route) => {
        const req = route.request();
        if (
          !["GET", "HEAD"].includes(req.method()) ||
          ["font", "image", "media"].includes(req.resourceType()) ||
          !permitted(new URL(req.url()))
        )
          return route.abort();
        return route.continue();
      });
      const response = await page.goto(url.href, {
        waitUntil: "domcontentloaded",
        timeout: 22000,
      });
      if (!response?.ok()) throw Error();
      await page
        .waitForFunction(() => document.body.innerText.length > 1050, null, {
          timeout: 6000,
        })
        .catch(() => {});
      title = await page.title();
      body = await page.locator("body").innerText({ timeout: 5000 });
    }
    const content = body.replace(/\s+/g, " ");
    const missing =
      markers.get(url.pathname)?.filter((m) => !content.includes(m)) ?? [];
    if (
      !title ||
      /404|not found/i.test(title) ||
      content.length < 500 ||
      missing.length
    ) {
      console.log("需复核", url.href, missing.join(" / "));
      process.exitCode = 1;
    } else console.log("可读", url.href, title.slice(0, 90));
  } catch {
    console.log("读取失败，请核对网络或原文地址", url.href);
    process.exitCode = 1;
  } finally {
    await page?.close();
  }
}
if (process.argv.slice(2).some((x) => x !== "--online"))
  throw Error("请省略参数或使用 --online。");
if (process.argv.includes("--online")) {
  const require = createRequire(path.resolve("package.json"));
  let chromium;
  for (const pkg of ["playwright", "playwright-core"]) {
    try {
      chromium = require(pkg).chromium;
      break;
    } catch {}
  }
  if (!chromium)
    throw Error(
      "在线复查需要当前目录可用的 Playwright。也可直接查看参考页链接。",
    );
  const browser = await chromium
    .launch()
    .catch(() => chromium.launch({ channel: "chrome" }));
  try {
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        while (queue.length) await check(browser, queue.shift());
      }),
    );
  } finally {
    await browser.close();
  }
}
