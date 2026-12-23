// 在隔离页面内执行。输出只含结构位置和测量值，不采集输入、正文或属性内容。
export function measure() {
  const pathOf = (el) => {
    const path = [];
    for (
      let node = el;
      node && node !== document.body;
      node = node.parentElement
    ) {
      path.unshift(
        node.localName +
          ":nth-child(" +
          (Array.prototype.indexOf.call(node.parentElement.children, node) +
            1) +
          ")",
      );
    }
    return "body > " + path.join(" > ");
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return (
      r.width > 0 &&
      r.height > 0 &&
      r.bottom > 0 &&
      r.right > 0 &&
      r.top < innerHeight &&
      r.left < innerWidth &&
      (el.checkVisibility?.({
        opacityProperty: true,
        visibilityProperty: true,
      }) ??
        (getComputedStyle(el).visibility === "visible" &&
          getComputedStyle(el).opacity !== "0")) &&
      !el.closest("[inert]")
    );
  };
  const scope =
    document.activeElement?.closest("dialog:modal") ??
    [...document.querySelectorAll("dialog:modal")].filter(visible).at(-1) ??
    document.body;
  const all = [...scope.querySelectorAll("*")].filter(visible);
  const round = (v) => Math.round(v * 100) / 100;
  const controls = [],
    clips = [],
    contrast = [],
    fonts = {},
    containers = [],
    visuallyHidden = [];
  const rgb = (value) =>
    value
      .match(/^rgb\((\d+), (\d+), (\d+)\)$/)
      ?.slice(1)
      .map(Number);
  const luminance = (arr) =>
    arr.reduce((sum, v, i) => {
      const c = v / 255;
      return (
        sum +
        [0.2126, 0.7152, 0.0722][i] *
          (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
      );
    }, 0);
  function background(el) {
    let bg;
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (
        s.opacity !== "1" ||
        s.filter !== "none" ||
        s.mixBlendMode !== "normal" ||
        (s.backdropFilter && s.backdropFilter !== "none")
      )
        return;
      if (!bg) {
        if (s.backgroundImage !== "none") return;
        if (s.backgroundColor === "rgba(0, 0, 0, 0)") continue;
        bg = rgb(s.backgroundColor);
        if (!bg) return;
      }
    }
    return bg;
  }
  let measured = 0,
    unknown = 0,
    disabled = 0;
  for (const el of all) {
    const s = getComputedStyle(el),
      r = el.getBoundingClientRect();
    // legend 的默认内边距可能把 1px 盒子撑宽。四边各裁一半时已没有可见区域。
    if (
      s.clipPath === "inset(50%)" ||
      (r.width <= 1 && r.height <= 1 && s.clip !== "auto")
    ) {
      visuallyHidden.push({
        at: pathOf(el),
        labels: [...(el.labels ?? [])].filter(visible).map((label) => {
          const box = label.getBoundingClientRect();
          return {
            at: pathOf(label),
            size: [round(box.width), round(box.height)],
          };
        }),
      });
      continue;
    }
    if (s.containerType && s.containerType !== "normal")
      containers.push({
        at: pathOf(el),
        width: round(
          el.clientWidth -
            parseFloat(s.paddingLeft) -
            parseFloat(s.paddingRight),
        ),
      });
    if (
      el.matches(
        "button,a[href],input,select,textarea,summary,[role=button],[role=switch],[role=tab],[role=menuitem],[role=checkbox],[role=combobox],[role=radio],[role=slider]",
      ) &&
      !el.matches(":disabled,[aria-disabled=true]")
    ) {
      const size = [round(r.width), round(r.height)];
      controls.push({
        at: pathOf(el),
        size,
        small: r.width < 24 || r.height < 24,
        radius: s.borderTopLeftRadius,
        font: s.fontSize,
      });
    }
    if (
      ![...el.childNodes].some(
        (n) => n.nodeType === 3 && n.textContent.trim(),
      ) ||
      el.matches("script,style,textarea,select,option,svg *")
    )
      continue;
    fonts[s.fontSize] = (fonts[s.fontSize] || 0) + 1;
    const x =
        el.scrollWidth > el.clientWidth + 1 &&
        ["hidden", "clip"].includes(s.overflowX),
      y =
        el.scrollHeight > el.clientHeight + 1 &&
        ["hidden", "clip"].includes(s.overflowY);
    if (x || y)
      clips.push({
        at: pathOf(el),
        x,
        y,
        ellipsis: s.textOverflow === "ellipsis",
      });
    if (el.closest(":disabled,[aria-disabled=true]")) {
      disabled++;
      continue;
    }
    const fg = rgb(s.color),
      bg = background(el);
    if (
      !fg ||
      !bg ||
      s.textShadow !== "none" ||
      (s.webkitTextFillColor && s.webkitTextFillColor !== s.color)
    ) {
      unknown++;
      continue;
    }
    const a = luminance(fg),
      b = luminance(bg),
      ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const size = parseFloat(s.fontSize),
      min =
        size >= 24 || (+s.fontWeight >= 700 && size >= (14 * 96) / 72)
          ? 3
          : 4.5;
    measured++;
    if (ratio < min) contrast.push({ at: pathOf(el), ratio, min, fg, bg });
  }
  return {
    viewport: [innerWidth, innerHeight],
    overflow: Math.max(
      0,
      document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    ),
    overflowX: getComputedStyle(document.documentElement).overflowX,
    containers,
    visuallyHidden,
    controls,
    fonts,
    clips,
    contrast,
    coverage: { measured, unknown, disabled },
  };
}

export function focusSample() {
  const el = document.activeElement;
  if (!el || el === document.body) return { focused: false };
  const s = getComputedStyle(el),
    r = el.getBoundingClientRect();
  const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  return {
    focused: true,
    focusVisible: el.matches(":focus-visible"),
    centerExposed: !!hit && el.contains(hit),
    outline: s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0,
    shadow: s.boxShadow !== "none",
  };
}
