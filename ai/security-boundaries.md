# 🚧 AI 对话安全边界与风控红线

大模型具备强大的意图理解能力，但也天然存在提示词注入（Prompt Injection）与幻觉风险。AgenticCPS 在设计之初便确立了 **“能力开放、资金零妥协”** 的五道硬性安全防线。

---

## 一、核心安全红线（不可绕过）

### 1. AI 对话零资金资产变更（Zero Asset Mutation via AI Chat）
- 凡涉及**返利扣减、冻结/解冻、提现申请、余额调整、Token 兑换提交**等资产变更动作，**严禁在 AI 对话流中直接执行**。
- 在 AI 对话中，资产领域严格限定为**只读查询**（`cps_get_rebate_balance`、`cps_query_exchange_status`、`cps_get_rebate_summary`）、规则解释（`cps_explain_rebate`）与跳转至确定性 UI 页面的深度链接引导。
- 真实资金变更必须由用户在确定性 UI 页面完成显式鉴权，并通过幂等 Saga 状态机执行。

### 2. 禁止资产写工具绑定至 AI 聊天角色
- 类似 `cps_create_token_exchange`（`ASSET_WRITE` 级别）的工具，在角色治理层与 `CpsMcpToolRiskRegistry` 中严格受控，不得绑定到普通 AI 聊天角色或 C 端导购对话工具集。

### 3. 受控写权限严格限定范围（`ATTRIBUTION_WRITE`）
当某运营/导购角色被显式授予有限写权限时，仅允许以下低风险归因与草稿类操作：
- ✅ **允许**：推广链接生成与归因留痕（`cps_generate_link`、`cpx_generate_tracking_link`）、选品主题推荐卡片生成（`cps_recommend_from_selection_theme`）、对话偏好标签与推广文案草稿。
- ❌ **绝对禁止**：执行任意 SQL/DML/DDL、通用数据库表 CRUD、篡改订单状态、覆盖佣金比例、修改平台凭证或提现账户。

### 4. 零信任身份与租户上下文（防越权）
- 模型生成的工具入参**绝不可被信任用于身份鉴权**；
- 一旦检测到请求体或工具入参尝试传入 `memberId`、`userId`、`tenantId`、`allowMutation` 等越权敏感字段，系统直接抛出 **`UNTRUSTED_IDENTITY`** 拒绝执行；
- 真实身份上下文只能由服务端已验签的 JWT 会话或服务间签名信封注入 `ToolContext`。

### 5. 全链路不可变审计与日志脱敏
- 所有工具执行强制写入不可变审计日志，记录 `traceId`、`conversationId`、`actorUserId`、`toolName`、脱敏后的参数快照与执行耗时；
- 严禁记录未经脱敏的 Prompt、Completion、平台 `AppSecret`、`accessKey` 或用户隐私凭据。

---

## 二、安全分层对照表

| 能力类别 | 代表工具 / 行为 | AI 对话中允许？ | 强制防护机制 |
| :--- | :--- | :---: | :--- |
| **商品与选品只读** | `cps_search_goods` / `cps_compare_prices` / `cps_find_resonance_goods` | ✅ 允许 | 明确标记为营销快照，不驱动资产结算 |
| **资产只读与解释** | `cps_get_rebate_balance` / `cps_query_orders` / `cps_explain_rebate` | ✅ 允许 | 强制可信 `ToolContext`，拒绝伪造身份 |
| **受控归因写入** | `cps_generate_link` / `cpx_generate_tracking_link` | ✅ 按角色授权 | 仅绑定当前登录会员归因，落库可审计 |
| **资金与资产变更** | 返利冻结扣减 / 提现 / `cps_create_token_exchange` | ❌ **禁止对话触发** | 必须走确定性 UI + 显式认证 + 幂等 Saga |
| **底层数据与配置** | 任意 SQL / 改订单状态 / 改平台密钥 | ❌ **全场景禁止** | 强类型参数化业务服务，无通用写工具 |
