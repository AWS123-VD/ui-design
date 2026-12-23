# Apple HIG · 按使用环境选择交互

官方资料核对日期 2026-12-23。先确认平台和系统版本。同一产品的 iPhone 端与 Mac 端可以具有不同的信息密度和导航方式。

## 平台差异

- [iOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios) 让主要内容和高频操作在单手使用时可达。利用系统返回行为、安全区和动态字体。优先检验横竖屏、最大文字档、键盘弹出和深色外观。低频动作可以后置，发现路径要短。
- [macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) 允许缩放窗口、使用菜单命令、键盘和精确指针。不要把手机界面等比放大。触摸场景可以放宽交互区域，同时保留适合键鼠的排列密度。
- [可访问性 Mobility](https://developer.apple.com/design/human-interface-guidelines/accessibility) 的表区分默认与最小控件尺寸。iOS / iPadOS 为 44×44 与 28×28 pt，macOS 为 28×28 与 20×20 pt。结合邻距和误触评估。网页的 CSS px 与设计稿像素各自判断。

## 界面组织

[布局](https://developer.apple.com/design/human-interface-guidelines/layout)让重要信息从阅读起点进入，复用对齐线、缩进和空白表达关系。[侧栏](https://developer.apple.com/design/human-interface-guidelines/sidebars)放持久目的地，[工具栏](https://developer.apple.com/design/human-interface-guidelines/toolbars)提供针对当前内容的操作。原生平台的溢出行为先交给系统。自绘控件需补验缩窄、键盘进入与焦点返回。

[按钮](https://developer.apple.com/design/human-interface-guidelines/buttons)同组尺寸协调，以样式区分优先级，操作后及时反馈。[录入](https://developer.apple.com/design/human-interface-guidelines/entering-data)强调减少重复劳动和保护敏感值。[文本框](https://developer.apple.com/design/human-interface-guidelines/text-fields)按输入长度留空间，提供查看被截内容的路径。[列表与表格](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)适合有共同属性的条目，图像占主导时考虑集合。

[字体](https://developer.apple.com/design/human-interface-guidelines/typography)同时检查大小、字重与背景。[颜色](https://developer.apple.com/design/human-interface-guidelines/color)要验证半透明表面叠在实图上的效果。[动效](https://developer.apple.com/design/human-interface-guidelines/motion)可以解释空间和状态变化，频繁操作避免额外等待。减少动效后也能理解结果。

[提醒](https://developer.apple.com/design/human-interface-guidelines/alerts)只中断需要用户立即作决定的任务。[进度](https://developer.apple.com/design/human-interface-guidelines/progress-indicators)总量可靠时显示确定进度，否则说明阶段。

**应用例**　相册在手机上点击照片进入详情，返回到原图。在桌面并排显示缩略图和检查器。两端都保留当前照片、编辑状态和撤销顺序。
