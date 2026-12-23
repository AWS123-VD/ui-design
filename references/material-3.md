# Material Design 3 · 多窗口与组件角色

官方资料核对日期 2026-12-23。[自适应设计](https://m3.material.io/foundations/layout/layout-overview/adaptive-design)围绕可用空间和输入方式。[布局骨架](https://m3.material.io/foundations/layout/scaffold/overview)先安排栏、侧轨和安全区，再让内容面板占据其余空间。

## 把窗口变化翻译成任务变化

[宽度断点](https://m3.material.io/foundations/layout/breakpoints/overview)用 dp 表达。Compact 小于 600，Medium 从 600 到小于 840，Expanded 从 840 到小于 1200，Large 从 1200 到小于 1600，Extra-large 从 1600 起。高度、软件键盘和分屏仍需独立考虑。网页组件按实际容器拥挤点决策。

对照断点页的五个问题。例如邮件应用随窗口变宽，可以显示摘要，分出列表与阅读区，扩大正文至合适行长，把导航移到侧轨，让等价的导航形式互换。保留已读位置、草稿和当前邮件，不能把一个高频命令转成需要猜测的多步入口。

- [栅格](https://m3.material.io/foundations/layout/grids-spacing/grids)用固定对齐线组织栏、内容和系统保留区。[间距](https://m3.material.io/foundations/layout/grids-spacing/spacing)让动作靠近影响的对象。[密度](https://m3.material.io/foundations/layout/grids-spacing/density)建议触摸目标至少 48×48 dp，亦给出默认目标 48×48 CSS px 的指引。图标可以更小。减少纵向留白时注意精准选择、相邻目标和[用户偏好](https://m3.material.io/foundations/accessible-design/overview)。
- [导航栏](https://m3.material.io/components/navigation-bar/guidelines)面向三至五个同级目的地，始终能辨认当前项。「新建」这类动作另作按钮。更宽窗口可用侧轨。保持目的地顺序和返回栈。
- [按钮](https://m3.material.io/components/buttons/overview)分普通与切换，填充、色调、描边及文字等样式表达强调程度。按钮文字说清结果。[文本框](https://m3.material.io/components/text-fields/guidelines)标签持续可见，预留帮助与错误空间。短标签无法完整显示时先重排字段。[对话框](https://m3.material.io/components/dialogs/guidelines)用于确实需要中断的决定。
- [颜色角色](https://m3.material.io/styles/color/roles)将 primary 与 on-primary 这类背景和前景搭配，区分 surface、container 与错误。不要用填充色直接代替前景。[字阶](https://m3.material.io/styles/typography/type-scale-tokens)按 display、headline、title、body、label 分工。基线字阶和强调样式按层级使用。[动效](https://m3.material.io/styles/motion/overview)保持运动方案一致，重要转场才突出表现。核对项目所用组件库能否支持 Expressive 版本。

**应用例**　手机表单提交失败时保留已填值并滚到错误处。换到平板分屏，输入焦点和键盘仍应指向原字段。
