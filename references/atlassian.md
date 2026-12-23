# Atlassian Design · 从视觉数值到可维护的变量

官方资料核对日期 2026-12-23。适合跨产品迁移、组件库和协作类界面。

## 先辨认用途

[设计变量](https://atlassian.design/foundations/tokens)连接设计稿和实现。[间距](https://atlassian.design/foundations/spacing)以 space.100 为 8px 基准，后缀表示比例。space.025 为 2px，space.075 为 6px，space.150 为 12px，space.200 为 16px。0–8px 多用于紧凑关系，12–24px 多用于容器与分组，32–80px 多用于页面结构。负间距可用于有意突破内边距的效果，需核对遮挡、命中区和焦点环。

[内容栅格](https://atlassian.design/foundations/grid)区分列、栏间距和外边距。常规设计网格以 12 等分表达结构，窄断点会改变列数。先扣除导航和面板，不能将内容栅格横跨所有外围区域。与 Ant 的 24 栏比较时，保留现有项目网格即可。

- [颜色](https://atlassian.design/foundations/color)区分可替换的点缀色与有意义的语义色。若更换颜色会改变用户对结果的判断，应赋予明确角色并补上文字或形状。
- [排版](https://atlassian.design/foundations/typography)按内容结构建立标题顺序，视觉样式和语义级别分别选择。[表面层级](https://atlassian.design/foundations/elevation)让背景和阴影配对。普通分组先用留白或边界，避免用浮起表面套凹陷表面。
- [按钮](https://atlassian.design/components/button/usage)区分动作与链接，限制同一区域里的竞争主操作。[无障碍](https://atlassian.design/foundations/accessibility)要求跨输入方式保持熟悉且可预期的行为。复用组件后检查组合后的焦点和名称。

**迁移例**　同为 8px 的按钮图文间隔、列表行距、卡片圆角在紧凑模式下可能分别变为 4、8、8px。先按用途拆开，再映射项目已有变量。避免全局搜索替换后改变形状。
