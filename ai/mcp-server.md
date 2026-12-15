---
title: MCP Server 与工具目录
description: 查看 AgenticCPS 登记的 25 项 MCP 工具，核对运行时可用范围、SSE 端点、商品搜索示例与资产权限边界。
---

# CPS MCP Server 与 25 个结构化工具 {#🔌-cps-mcp-server-与-25-个结构化工具}

AgenticCPS 可通过 MCP 向受控客户端提供商品搜索、比价与选品工具。接入前先确认部署方允许开放哪些工具，特别是会员查询和归因写入的权限。

::: warning 先核对工具范围
当前源码仍登记了资产写工具。接入 AI 对话或 Agent 前，必须在服务端排除资产写入，并确认工具发现列表、角色绑定和工作流没有开放该能力。若无法隔离，请暂缓连接。详见[AI 对话安全边界](/ai/security-boundaries)。
:::

---

## 一、服务端点与协议参数

| 参数 | 默认值 | 说明 |
| :--- | :--- | :--- |
| **服务名称** | `cps-mcp-server` | Spring AI MCP Server 标识 |
| **传输协议** | SSE（Server-Sent Events） | 同步 WebMVC 实现 |
| **SSE 连接端点** | `http://127.0.0.1:48080/sse` | 本机地址示例，按实际部署确认传输方式和访问权限 |
| **消息上报端点** | `/mcp/message` | MCP 协议客户端消息通道 |
| **源码登记项** | **25 个**（6 大能力组） | 21 项只读、3 项归因写入、1 项资产写入。实际可见范围以服务端策略和客户端发现结果为准 |

---

## 二、25 个 MCP Tools 交互浏览器与客户端配置生成

按分类或用途筛选工具。目录仅展示源码登记信息，配置示例用于说明地址，具体格式、认证和传输支持请按所用客户端核对。

<McpToolExplorer />

---

## 三、外部 Agent（Codex / Claude / Cursor）接入实战

1. 在隔离测试环境启动后端，配置一个具备查询权限的商品渠道。为测试角色只开放 `cps_search_goods` 和 `cps_compare_prices`。
2. 核实部署的传输协议和认证要求。支持 SSE 的客户端可参考上方地址配置，连接后检查实际工具列表。仅填写 URL 不会授予会员身份。
3. 发送“搜索 200 元以内的电饭煲，给我三款候选”。对照工具参数和渠道返回值，检查结果中的平台、价格、商品标识，不要将估算值当作结算依据。

## 商品搜索工具示例

**工具名** `cps_search_goods` · 通过已授权的 MCP 会话调用，风险登记为只读。以下示例是工具参数与业务结果，省略协议封装，不对应同名 HTTP 接口。

| 参数 | 说明 |
| --- | --- |
| `keyword` | 必填，商品关键词 |
| `platform_code` / `vendor_code` | 可选，指定平台后可选择供应商 |
| `price_min` / `price_max` | 可选，价格区间，单位元 |
| `page_size` | 可选，默认 10，返回数量限制在 1 至 20 |

```json
{"keyword":"电饭煲","price_max":200,"page_size":3}
```

| 结果字段 | 说明 |
| --- | --- |
| `total` / `returned` | 本次候选数量及实际返回数量 |
| `platformCounts` / `goods` | 各平台候选数及商品数组 |
| `selectionNote` / `error` | 选择依据及错误提示 |

下面是 `CpsSearchGoodsToolFunction` 中查询异常时的返回结构。

```json
{"total":0,"returned":0,"platformCounts":{},"goods":[],"selectionNote":null,"error":"搜索失败，请稍后重试"}
```

**排查**　连接失败先确认服务端传输配置与网关路径。能连接但看不到工具时核对角色和租户策略。出现搜索失败时检查渠道授权，若商品缺少价格则需要人工核价。

源码对照见 `CpsMcpToolConfiguration`、`CpsMcpToolRiskRegistry`、`CpsSearchGoodsToolFunction` 和 `qiji-server` 的 `application.yaml`。
