# UI Design · 通用界面设计

A framework-independent Codex skill for UI design, implementation, and review across web, mobile, and desktop. The guides are written in Chinese and link to the original standards.

让 Codex 根据产品、内容和输入方式选择合适的设计规则。可以从一张截图开始评审，也可以在现有代码中优化页面，或从零设计一条完整的操作路径。

## 安装

在 Codex 中直接输入以下请求。安装后重启 Codex 或打开已能识别该技能的新会话。

~~~text
请使用 $skill-installer 从 GitHub 仓库 AWS123-VD/ui-design 安装技能，路径为 .，名称为 ui-design。
~~~

也可以用 Git 安装到默认用户目录。已有同名技能时先检查来源和本地修改，避免覆盖。

**Windows PowerShell**

~~~powershell
git clone https://github.com/AWS123-VD/ui-design.git "$HOME/.codex/skills/ui-design"
~~~

**macOS / Linux**

~~~sh
git clone https://github.com/AWS123-VD/ui-design.git "$HOME/.codex/skills/ui-design"
~~~

如果设置了 `CODEX_HOME`，使用其下的 `skills/ui-design` 目录。通过 Git 安装后，可在克隆目录内运行 `git pull --ff-only` 更新。

## 试一试

~~~text
用 $ui-design 评审这张手机结算页截图。按影响排序，标明哪些判断还需要运行页面验证。先不要改代码。
~~~

~~~text
用 $ui-design 优化订单列表。保留现有组件、主题和批量操作，在窄屏与长商品名下验证筛选和付款入口。
~~~

~~~text
用 $ui-design 为摄影展设计首页，给出首屏内容、宽窄布局、字体层级和作品图片的裁切策略。
~~~

例如某个菜单页要求商品卡片至少 148px 宽，列间距 12px，左右各留 18px。双列所需的最小屏宽是 344px。320px 时可使用单列，375px 时两列各为 163.5px。设计应以实际内容和可用空间为依据。

## 设计依据

[技能入口](SKILL.md)按问题选择参考资料。每份笔记包含原文链接、适用情境和示例。平台建议、网页标准和项目已有约束各自适用。

| 参考 | 适用问题 |
| --- | --- |
| [Apple HIG](references/apple-hig.md) | iOS 与 macOS 的平台行为、导航和操作目标 |
| [Material Design 3](references/material-3.md) | 多窗口布局、触控、面板重排、颜色角色 |
| [Fluent 2](references/fluent-2.md) | 桌面生产力、工具栏、光学对齐 |
| [IBM Carbon](references/carbon.md) | 密集数据、表单和批量操作 |
| [Atlassian Design](references/atlassian.md) | Design Tokens、跨主题迁移、分组 |
| [Ant Design](references/ant-design.md) | 中文中后台、栅格和数据展示 |
| [WCAG 2.2 与交互模式](references/accessibility.md) | 焦点、缩放、对比度和指针目标 |

另见[页面布局](references/layout.md)、[视觉系统](references/visual.md)、[组件行为](references/components.md)和[评审与验收](references/review.md)。

## 可选工具

正常阅读和调用不需要安装前端框架。以下命令在仓库根目录运行，建议使用 Node.js 20 或更高版本。

~~~sh
node scripts/metrics.mjs contrast '#777' '#fff'
node scripts/metrics.mjs grid 339 148 12
node scripts/check-sources.mjs
node --test scripts/self-test.mjs
~~~

网格参数依次是扣除页边距等占用后的内容宽、最小列宽和列间距。对比度工具接受不透明的十六进制 sRGB 颜色。离线检查会核对引用路径与来源域名。

- CSS 盘点需在能够解析 PostCSS 的项目目录运行。传入项目内的样式文件或目录。
- 页面测量使用已有浏览器测试页面，结果用于定位问题。复杂材质、读屏顺序与真实触摸操作仍需人工复验。
- 仅在需要重新核对官方资料时使用 `--online`。该选项需要 Playwright 或 playwright-core，以及可用的 Chromium 或 Chrome。详见[工具用法和限制](references/review.md)。

## 贡献与许可

欢迎通过 Issue 或 Pull Request 提供可复现的设计案例、纠错和来源更新。请使用合成或脱敏数据，并注明适用平台及官方出处。

原创代码和笔记采用 [MIT License](LICENSE)。本项目独立整理，未获上述设计体系的官方背书。外部文档、品牌与商标的权利归各自权利人所有。
