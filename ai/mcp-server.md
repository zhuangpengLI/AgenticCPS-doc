# 🔌 CPS MCP Server 与 25 个结构化工具

AgenticCPS 内置基于 Spring AI 2.0.1（`spring-ai-starter-mcp-server-webmvc`）的同步 **MCP Server**，让 Claude Desktop、Cursor、Codex、OpenClaw 或任意自研 AI Agent 无需逐个对接电商平台 API，即可直接获得跨平台搜券、比价、共振选品、转链与订单查询能力。

---

## 一、服务端点与协议参数

| 参数 | 默认值 | 说明 |
| :--- | :--- | :--- |
| **服务名称** | `cps-mcp-server` | Spring AI MCP Server 标识 |
| **传输协议** | SSE（Server-Sent Events） | 同步 WebMVC 实现 |
| **SSE 连接端点** | `http://127.0.0.1:48080/sse` | 外部 Agent 连接入口 |
| **消息上报端点** | `/mcp/message` | MCP 协议客户端消息通道 |
| **暴露工具总数** | **25 个**（6 大能力组） | 与 `CpsMcpToolConfiguration` / `CpsMcpToolRiskRegistry` 源码完全一致 |

---

## 二、25 个 MCP Tools 交互浏览器与客户端配置生成

在下方按能力分组检索全部 25 个工具、查看每个工具的风险等级，并一键复制外部 Agent 的 JSON 接入配置：

<McpToolExplorer />

---

## 三、外部 Agent（Codex / Claude / Cursor）接入实战

1. 启动 AgenticCPS 后端（本地端口 `48080`，确认已至少配置一个有效电商供应商，如大淘客或好单库）。
2. 在你的 Agent 客户端 MCP 配置文件中填入上方工具生成的 `mcpServers` JSON（如果通过 Nginx 暴露公网，请确保配置了 `proxy_buffering off` 与访问鉴权）。
3. 重启或刷新 Agent 客户端，即可用自然语言直接测试：
   - *“帮我全网搜索 200 元以内的降噪蓝牙耳机，跨平台比价后按券后到手净价排前 3 名”* → 自动触发 `cps_search_goods` + `cps_compare_prices`。
   - *“从已发布的精选主题里挑 3 款高佣露营好物，分析卖点并给出小红书推广建议”* → 自动触发 `cps_list_selection_themes` + `cps_promotion_strategy_advice`。
   - *“帮我查询本周已归因的返利汇总并解释返利怎么结算”* → 自动触发 `cps_get_rebate_summary` + `cps_explain_rebate`（需在可信会员上下文中调用）。

::: warning 重要安全提醒
- 外部 Agent 调用涉及会员订单或余额的工具时，**严禁在参数中直接手传 `memberId` 或 `userId`**（会被系统以 `UNTRUSTED_IDENTITY` 拦截），必须经由受信任的服务端登录会话或签名信封注入 `ToolContext`。
- `cps_create_token_exchange` 属于 `ASSET_WRITE` 级工具，**禁止直接开放给普通 AI 对话角色**。
:::
