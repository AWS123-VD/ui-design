// 核心自测仅用 Node 内置模块，便于迁移到无前端依赖的目录。
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { contrast, grid } from "./metrics.mjs";
const run = (file, ...args) =>
  spawnSync(
    process.execPath,
    [fileURLToPath(new URL(file, import.meta.url)), ...args],
    { encoding: "utf8" },
  );
test("对比度按原始值判断，支持短写和大小写", () => {
  assert.equal(contrast("#fff", "#000000").ratio, 21);
  assert.equal(contrast("#FFF", "#ffffff").ratio, 1);
  assert.equal(contrast("#777", "#fff").atLeast4_5, false);
  assert.equal(contrast("#767676", "#fff").atLeast4_5, true);
  assert.deepEqual(contrast("#AbC", "#123"), contrast("#112233", "#aabbcc"));
  assert.throws(() => contrast("#fff8", "#000"));
});
test("边距外扣，临界列宽与不足一列", () => {
  assert.deepEqual(grid(320 - 2 * 18, 148, 12), {
    columns: 1,
    columnWidth: 284,
    nextThreshold: 308,
    belowMinimum: false,
  });
  assert.equal(grid(308, 148, 12).columns, 2);
  assert.equal(grid(339, 148, 12).columnWidth, 163.5);
  assert.equal(grid(147, 148, 12).belowMinimum, true);
  assert.equal(grid(0.3, 0.1, 0).columns, 3);
  assert.throws(() => grid(360, 0, 16));
  assert.throws(() => grid(360, 100, -1));
});
test("命令行可在技能目录外执行", () => {
  const result = run("metrics.mjs", "grid", "684", "220", "12");
  assert.equal(result.status, 0);
  assert.equal(JSON.parse(result.stdout).columns, 3);
  assert.equal(run("metrics.mjs", "contrast", "#FFF", "#XYZ").status, 1);
  assert.equal(run("audit-css.mjs", "..").status, 1);
});
test("核对资源链接与官方来源，不联网", () => {
  const result = run("check-sources.mjs");
  assert.equal(result.status, 0, result.stderr);
});
