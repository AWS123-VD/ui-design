# IBM Carbon · 组合、录入与数据密度

官方资料核对日期 2026-12-23。适合高频录入、比较多条记录和批量操作。

## 组件与间距

[Spacing / Stacking](https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/)的 spacing-01 到 spacing-13 对应 2、4、8、12、16、24、32、40、48、64、80、96、160px。64px 只是其中一档。小档适合组件细节，大档调节内容密度。Stack 将兄弟元素的排列交给父层，组件管理自身内边距。

例如纵向 flex 中，字段末尾 8px margin 加父级 12px gap 得到 20px。若同组目标是 12px，先消除重复来源，保留面板外沿。普通块布局另检查外边距折叠。流式布局的自动留白、栅格沟槽和组件间距分别测量。

## 选型与验证

- [表单](https://carbondesignsystem.com/patterns/forms-pattern/)仅索取当前任务所需信息，交代必填与选填。[文本输入](https://carbondesignsystem.com/components/text-input/usage/)按预期长度和格式选择，选项固定时优先选择器。用户可以输入自定义值时需保留自由输入。
- [按钮](https://carbondesignsystem.com/components/button/usage/)为页面确定一个主要行动，其他操作降级。针对多任务工作区，先确认当前上下文，避免把所有工具都高亮。
- [数据表](https://carbondesignsystem.com/components/data-table/usage/)支持按列比较，表头与数据行使用协调密度。区分查询工具和选中后的批量工具。排序、分页和筛选变化后，检查选择是否仍指向正确记录。
- [页签](https://carbondesignsystem.com/components/tabs/usage/)适合平级内容。需要同时比较时选择并列或表格，需要按序完成时选步骤。切换前查输入是否保留。
- [模态框](https://carbondesignsystem.com/components/modal/usage/)用于必须先处理的决定。[通知](https://carbondesignsystem.com/components/notification/usage/)保持简短，说明下一步。错误绑定相关任务，重要结果留在用户能重新找到的位置。

**应用例**　库存盘点时，批量修改前显示作用数量、仓库和选中范围。部分失败时保留失败行并提供针对性重试，避免重复修改成功项。
