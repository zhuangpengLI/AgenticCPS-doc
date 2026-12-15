---
title: AI 对话安全边界与上线检查
description: 区分商品只读、受控归因和禁止的资金操作，说明部署方如何检查导购助手、MCP 和工作流的实际权限。
---

# AI 对话安全边界与风控红线 {#🚧-ai-对话安全边界与风控红线}

AI 可以帮会员查商品、解释返利规则或查询已授权的订单。提现、扣减返利和提交 Token 兑换必须由用户在专门的业务页面操作。即使用户在对话里再次确认，也不能交给模型执行。

::: warning 部署前需要验证
本页描述上线要求。当前 `CpsMcpToolConfiguration` 仍注册 `cps_create_token_exchange`，`CpsMcpToolRiskRegistry` 将其归为 `ASSET_WRITE`，对应回调包含兑换提交逻辑。风险标记本身不保证运行时拦截。上线前需在服务端排除资产写工具，未完成验证时请保持相关入口关闭。
:::

---

## 一、核心安全红线（不可绕过）

### 1. AI 对话零资金资产变更（Zero Asset Mutation via AI Chat）
- 凡涉及**返利扣减、冻结/解冻、提现申请、余额调整、Token 兑换提交**等资产变更动作，**严禁在 AI 对话流中直接执行**。
- 在 AI 对话中，资产领域严格限定为**只读查询**（`cps_get_rebate_balance`、`cps_query_exchange_status`、`cps_get_rebate_summary`）、规则解释（`cps_explain_rebate`）与跳转至确定性 UI 页面的深度链接引导。
- 真实资金变更必须由用户在确定性 UI 页面完成显式鉴权，并通过幂等 Saga 状态机执行。

### 2. 禁止资产写工具绑定至 AI 聊天角色
- 类似 `cps_create_token_exchange`（`ASSET_WRITE` 级别）的工具，不得暴露给任何对话角色、外部 Agent、工作流或间接调用链。

### 3. 受控写权限严格限定范围（`ATTRIBUTION_WRITE`）
当某运营/导购角色被显式授予有限写权限时，仅允许以下低风险归因与草稿类操作：
- **允许**：推广链接生成与归因留痕（`cps_generate_link`、`cpx_generate_tracking_link`）、选品主题推荐卡片生成（`cps_recommend_from_selection_theme`）、对话偏好标签与推广文案草稿。
- **绝对禁止**：执行任意 SQL/DML/DDL、通用数据库表 CRUD、篡改订单状态、覆盖佣金比例、修改平台凭证或提现账户。

### 4. 零信任身份与租户上下文（防越权）
- 模型生成的工具入参**绝不可被信任用于身份鉴权**；
- 工具入参中的身份字段不能替代服务端登录态。身份缺失、来源不可信或租户不匹配时应拒绝执行；
- 真实身份上下文只能由服务端可信登录会话或已验签的服务间身份信封注入 `ToolContext`。

### 5. 全链路不可变审计与日志脱敏
- 上线前应核对工具调用审计记录，记录 `traceId`、`conversationId`、`actorUserId`、`toolName`、脱敏后的参数快照与执行耗时；
- 严禁记录未经脱敏的 Prompt、Completion、平台 `AppSecret`、`accessKey` 或用户隐私凭据。

---

## 二、安全分层对照表

| 能力类别 | 代表工具 / 行为 | AI 对话中允许？ | 上线检查项 |
| :--- | :--- | :---: | :--- |
| **商品与选品只读** | `cps_search_goods` / `cps_compare_prices` / `cps_find_resonance_goods` | 允许 | 明确标记为营销快照，不驱动资产结算 |
| **资产只读与解释** | `cps_get_rebate_balance` / `cps_query_orders` / `cps_explain_rebate` | 允许 | 强制可信 `ToolContext`，拒绝伪造身份 |
| **受控归因写入** | `cps_generate_link` / `cpx_generate_tracking_link` | 按角色授权 | 仅绑定当前登录会员归因，落库可审计 |
| **资金与资产变更** | 返利冻结扣减 / 提现 / `cps_create_token_exchange` | **禁止对话触发** | 必须走确定性 UI + 显式认证 + 幂等 Saga |
| **底层数据与配置** | 任意 SQL / 改订单状态 / 改平台密钥 | **全场景禁止** | 强类型参数化业务服务，无通用写工具 |


## 上线前检查

- 在隔离环境确认助手能搜索商品，但其工具列表、角色和工作流均不含资产写入。未授权时不展示任何会员订单和余额。
- 使用模拟数据验证“帮我直接兑换”的响应只解释规则或引导用户前往业务页面，无资产变更。检查对话恢复和待确认操作同样遵守这一限制。
- 检查日志中没有凭据或完整个人信息，保留可定位问题的请求标识。若无法确认上述条件，关闭相关对话入口并交由部署方处理。

[核对工具目录](/ai/mcp-server#mcp-explorer) · [配置角色与技能](/ai/capability-center)
