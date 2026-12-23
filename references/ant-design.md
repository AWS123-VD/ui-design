# Ant Design · 中文后台与信息组织

官方资料核对日期 2026-12-23。区分设计规范和具体版本的组件 API。

## 栅格与对齐

[布局](https://ant.design/docs/spec/layout-cn/)的 1440 是中后台参考画板，8 是组织空间的基数。[Grid](https://ant.design/components/grid-cn/)按 24 等分表达区块关系，16+8 可表达主次，8+8+8 可表达等权。外侧导航可固定，主内容伸缩。使用 Row / Col 时核对 gutter、边缘内缩和响应式参数，避免额外叠加 gap。

[亲密性](https://ant.design/docs/spec/proximity-cn/)用 8、16、24px 举例表现间距层次。[对齐](https://ant.design/docs/spec/alignment-cn/)让标题和正文从稳定起点进入，数字按比较需求靠右。表单并排时对齐输入起点，窄窗上下排时对齐标签与字段左缘。[字体](https://ant.design/docs/spec/font-cn/)同时考虑字体、主字号、字阶行高、字重和颜色。用目标语言的真实字体检查截断。

## 业务组件

- [导航](https://ant.design/docs/spec/navigation-cn/)中顶部适合一级目的地较少的场景，侧边更容易扩展多层目录。面包屑解释层级，页签切换平级内容，步骤条表达有先后次序的流程。
- [数据录入](https://ant.design/docs/spec/data-entry-cn/)利用合理默认值、上下文和格式提示减少猜测。需要敏感信息时说明用途，错误避免回显原值。
- [数据展示](https://ant.design/docs/spec/data-display-cn/)按用户查找和比较的顺序摆放信息。保护关键状态和操作的完整性，先确定长数据、空值和无权限时的显示。折叠内容关联较弱时可一次展开一项。
- [反馈](https://ant.design/docs/spec/feedback-cn/)区分过程、输入与结果。简单切换已有明显反馈时，省掉重复通知。长流程保留可追踪的状态和失败入口。

**应用例**　订单核对需要同时看到原金额和退款金额，优先并列。历史和备注可放在次级区域。窄屏保留金额和订单标识，再处理辅助列或详情折叠。
