// 只读盘点普通 CSS 字面值。页面最终效果还取决于层叠、容器和交互状态。
import { lstatSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const root = realpathSync(process.cwd());
let postcss;
const relative = (file) => path.relative(root, file).split(path.sep).join("/");
const read = (file) =>
  postcss.parse(readFileSync(file, "utf8"), { from: file });
const ignore = new Set([
  "vendor",
  "node_modules",
  ".git",
  "dist",
  "build",
  "coverage",
  ".next",
  "target",
  ".cache",
  "out",
]);
const spacing =
  /^(?:gap|row-gap|column-gap|(?:margin|padding)(?:-(?:top|bottom|left|right|(?:block|inline)(?:-start|-end)?))?)$/i;
const variable = /^--[\w-]+$/;
const px = /^(?:\d+(?:\.\d+)?|\.\d+)px$/i;

function* styles(file) {
  const stat = lstatSync(file);
  if (stat.isSymbolicLink() || ignore.has(path.basename(file).toLowerCase()))
    return;
  if (stat.isDirectory()) {
    for (const item of readdirSync(file).sort())
      yield* styles(path.join(file, item));
  } else if (
    stat.isFile() &&
    file.endsWith(".css") &&
    !file.endsWith(".min.css")
  )
    yield file;
}

const categories = {
  typography: /^(font-size|font-weight|line-height|letter-spacing)$/i,
  radius:
    /^border(?:-(?:top|bottom|start|end)-(?:left|right|start|end))?-radius$/i,
  color:
    /^(?:color|fill|stroke|background|(?:accent|outline|caret|background|border(?:-(?:top|bottom|left|right))?)-color)$/i,
  motion: /^(?:animation|transition)(?:-duration|-delay)?$/i,
  control: /^(?:min-|max-)?(?:height|width|block-size|inline-size)$/i,
};
function literals(decl) {
  const prop = decl.prop.toLowerCase();
  const category = Object.keys(categories).find((key) =>
    categories[key].test(prop),
  );
  if (!category) return [];
  if (
    category === "control" &&
    !/\b(?:button|input|select|textarea|switch|control|tab|checkbox|radio)\b/i.test(
      decl.parent.selector ?? "",
    )
  )
    return [];
  const values = postcss.list
    .comma(decl.value)
    .flatMap((v) => postcss.list.space(v));
  return [...new Set(values)]
    .filter((v) => {
      if (category === "color")
        return /^(?:#(?:[a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})|(?:rgb|hsl)a?\([^()]+\)|white|black)$/i.test(
          v,
        );
      if (category === "motion") return /^(?:\d*\.)?\d+m?s$/i.test(v);
      if (prop === "font-weight" || prop === "line-height")
        return /^(?:\d*\.)?\d+(?:px|rem|em|%)?$/i.test(v);
      return /^-?(?:\d*\.)?\d+(?:px|em|rem|%)$/i.test(v);
    })
    .map((value) => ({ category, value }));
}
function audit(input) {
  const target = path.resolve(root, input);
  const rel = path.relative(root, target);
  if (path.isAbsolute(rel) || rel.split(path.sep).includes(".."))
    throw Error("请在当前工作目录内选择 CSS 文件或目录。");
  let cursor = root;
  for (const part of rel.split(path.sep).filter(Boolean)) {
    cursor = path.join(cursor, part);
    if (ignore.has(part.toLowerCase()) || lstatSync(cursor).isSymbolicLink())
      throw Error("请跳过第三方目录和符号链接。");
  }
  const names = new Map();

  const groups = Object.fromEntries(
    Object.keys(categories).map((k) => [k, []]),
  );
  const files = [...styles(target)];
  if (!files.length) throw Error("范围内没有 CSS 文件，请检查路径。");
  try {
    postcss = createRequire(path.join(root, "package.json"))("postcss");
  } catch {
    throw Error(
      "当前目录无法解析 PostCSS，请使用已具备该依赖的项目目录，或直接查阅 CSS。",
    );
  }
  const values = new Map();
  let declarations = 0;
  for (const file of files) {
    const css = read(file);
    css.walkDecls(variable, (decl) => {
      if (!px.test(decl.value)) return;
      const size = parseFloat(decl.value);
      if (!names.has(size)) names.set(size, new Set());
      names.get(size).add(decl.prop);
    });
    css.walkDecls((decl) => {
      for (const { category, value } of literals(decl))
        groups[category].push({
          file: relative(file),
          line: decl.source.start.line,
          property: decl.prop,
          value,
        });
    });
    css.walkDecls(spacing, (decl) => {
      declarations++;
      // 每条声明内同值只记一次。保留简写中的独立数值，忽略函数内部的回退值。
      const sizes = new Set(
        postcss.list
          .space(decl.value)
          .filter((v) => px.test(v))
          .map(parseFloat),
      );
      for (const size of sizes) {
        if (size <= 0) continue;
        if (!values.has(size)) values.set(size, []);
        values.get(size).push({
          file: relative(file),
          line: decl.source.start.line,
          property: decl.prop,
        });
      }
    });
  }
  const entries = [...values]
    .map(([size, locations]) => ({
      px: size,
      count: locations.length,
      tokens: [...(names.get(size) ?? [])],
      locations,
    }))
    .sort((a, b) => b.count - a.count || a.px - b.px);
  return { files: files.length, declarations, entries, groups };
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const args = process.argv.slice(2);
  const paths = args.filter((arg) => arg !== "--json");
  const usage = "node audit-css.mjs <当前目录内的 CSS 文件或目录> [--json]";
  if (args.includes("--help")) console.log(usage);
  else
    try {
      if (paths.length !== 1 || paths[0].startsWith("-")) throw Error(usage);
      const report = audit(paths[0]);
      if (args.includes("--json")) console.log(JSON.stringify(report, null, 2));
      else {
        console.log(
          "CSS 文件",
          report.files,
          "间距声明",
          report.declarations,
          "同值变量仅供参考，--json 查看全部位置",
        );
        for (const [key, group] of Object.entries(report.groups))
          console.log(key, group.length);
        for (const e of report.entries.slice(0, 15))
          console.log(
            e.px + "px",
            e.count + " 处",
            e.tokens.join(" / ") || "无同值变量",
            e.locations[0].file + ":" + e.locations[0].line,
          );
      }
    } catch (e) {
      console.error(
        e.name === "CssSyntaxError"
          ? "CSS 解析失败，请检查文件和行号 " + relative(e.file) + ":" + e.line
          : e.code
            ? "请核对路径与文件权限。"
            : e.message,
      );
      process.exitCode = 1;
    }
}
