import path from "node:path";
import { fileURLToPath } from "node:url";
function luminance(input) {
  if (!/^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(input))
    throw Error(
      "请提供 #RGB 或 #RRGGBB 格式的纯色。半透明色需先核对实际背景。",
    );
  let hex = input.slice(1);
  if (hex.length === 3) hex = [...hex].map((c) => c + c).join("");
  return hex.match(/../g).reduce((sum, v, i) => {
    const s = parseInt(v, 16) / 255;
    return (
      sum +
      [0.2126, 0.7152, 0.0722][i] *
        (s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4)
    );
  }, 0);
}
export function contrast(a, b) {
  const x = luminance(a),
    y = luminance(b);
  const ratio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  return {
    ratio,
    atLeast3: ratio >= 3,
    atLeast4_5: ratio >= 4.5,
    atLeast7: ratio >= 7,
  };
}
export function grid(width, min, gap) {
  if (
    ![width, min, gap].every(Number.isFinite) ||
    width < 0 ||
    min <= 0 ||
    gap < 0
  )
    throw Error("内容宽和间距须非负，最小列宽须大于零，单位应一致。");
  const n = (width + gap) / (min + gap);
  const columns = Math.floor(n + Number.EPSILON * Math.max(n, 1));
  if (
    !Number.isSafeInteger(columns) ||
    !Number.isFinite((columns + 1) * min + columns * gap)
  )
    throw Error("数值范围过大，请核对列宽。");
  return {
    columns,
    columnWidth: columns ? (width - (columns - 1) * gap) / columns : null,
    nextThreshold: (columns + 1) * min + columns * gap,
    belowMinimum: columns === 0,
  };
}
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const [mode, ...args] = process.argv.slice(2);
  const usage = [
    "node metrics.mjs contrast '#767676' '#ffffff'",
    "node metrics.mjs grid <可用内容宽> <最小列宽> <列间距>",
    "先扣除两侧留白、导航等占用。columns 是最大可容纳列数，0 表示最小单列也放不下。nextThreshold 是再增加一列所需的内容宽。",
    "示例中，320px 屏宽减去左右各 18px，运行 node metrics.mjs grid 284 148 12",
  ].join("\n");
  try {
    if (mode === "--help") console.log(usage);
    else if (mode === "contrast" && args.length === 2)
      console.log(JSON.stringify(contrast(...args)));
    else if (
      mode === "grid" &&
      args.length === 3 &&
      args.every((v) => v.trim())
    )
      console.log(JSON.stringify(grid(...args.map(Number))));
    else throw Error(usage);
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
