# Fluent 2 · 桌面操作与光学对齐

官方资料核对日期 2026-12-23。优先用于 Windows 和密集生产力工具。React 组件文档中的交互思路可跨技术栈参考。

## 间距与排版

[Layout / Global spacing ramp](https://fluent2.microsoft.design/layout)以 4px 为基础，Web 表包含 0、2、4、6、8、10、12、16、20、24、28、32、36、40、48、52、56px。2、6、10px 可补偿图标内部留白。从元素边界框量实际间距，然后看可见轮廓和文本基线。不能只用是否整除 4 判断。

[排版](https://fluent2.microsoft.design/typography)按基线组织垂直节奏。长段落顺阅读方向对齐，数字对比可独立对齐。避免依靠整段大写字母强调。中英混排检查实际字体、字重和图标中心。

## 工具和命令

- [工具栏](https://fluent2.microsoft.design/components/web/react/core/toolbar/usage)按相关子任务分组，主任务常用操作固定可见。图标需可辨认并具备可访问名称和提示，多工具栏需可区分。溢出菜单为图标补足文字。
- [按钮](https://fluent2.microsoft.design/components/web/react/core/button/usage)让同权操作保持中性。分裂按钮的默认命令无需在列表重复。即时生效的二态设置宜用开关。[输入](https://fluent2.microsoft.design/components/web/react/core/input/usage)宽度反映预期内容，必需说明放在持久标签与帮助中。
- [对话框](https://fluent2.microsoft.design/components/web/react/core/dialog/usage)避免重复选项和层层嵌套。若现有保护涉及未保存修改，先验证数据安全，再判断能否在原位完成确认。
- [颜色](https://fluent2.microsoft.design/color)控制品牌色面积，语义色传递有后果的状态。[层级](https://fluent2.microsoft.design/elevation)按背景校验阴影，彩色表面需要单独判断。[动画](https://fluent2.microsoft.design/motion)大面积切换宜避免漫长位移。

**应用例**　16px 图标内部自带 2px 空白，外侧 6px 的间隔可能形成约 8px 的可见空隙。先量边界与字形，再决定是否保留。若含缩放、不同图标集或粗指针，还要检查真实点击区。
