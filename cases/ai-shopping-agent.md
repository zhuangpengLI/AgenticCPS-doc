# 🤖 场景 2：搭建 AI 智能导购助手

## 典型画像与痛点

**小李**是一名独立 AI 开发者，正在给自己的垂类网站、IM 机器人或 App 增加“懂省钱的 AI 购物助手”。
- **使用前**：要逐家研究淘宝、京东、拼多多开放平台的签名算法、限流与归因参数，自己手写十几个 Function Calling 工具，还要担心用户一句话注入诱导大模型修改余额或越权查别人订单。
- **使用 AgenticCPS 后**：直接通过内置 **MCP Server（`/sse`）** 接入 25 个现成 CPS/CPX 工具，或者直接复用 `mall-uniapp` 移动端 AI 导购页面，开箱即用且资金绝对安全。

---

## 典型 AI 导购对话流

```text
用户：“预算 300 以内，给我找一款适合通勤降噪的蓝牙耳机，顺便对比下京东和淘宝哪个到手更划算，发我领券链接。”
   │
   ▼
1. Agent 调用 cps_search_goods + cps_compare_prices（READ_ONLY）
   -> 并发检索跨平台候选商品、优惠券、预估返利与到手净价
   │
   ▼
2. Agent 调用 cps_purchase_decision（READ_ONLY）
   -> 输出客观对比结论（标注价格/券为营销快照，最终以平台结算为准）
   │
   ▼
3. 用户确认选中某款 -> Agent 调用 cps_generate_link（ATTRIBUTION_WRITE）
   -> 使用服务端注入的可信登录会员上下文生成专属返利链接/口令并落库归因
   │
   ▼
4. 用户事后追问：“我刚才下单返了多少钱？怎么兑换成 AI Token？”
   -> Agent 调用 cps_query_orders + cps_explain_rebate（READ_ONLY）
   -> 展示状态并引导点击确定性 UI 按钮去兑换（绝不在对话里直接扣减资金）
```

---

## 快速落地清单

1. 阅读 [🔌 CPS MCP Server 与 25 工具](/ai/mcp-server)，一键复制 SSE 配置接入你的 Agent 客户端或 LangChain/Spring AI 应用。
2. 在后台 **AI 能力中心** 为 C 端导购角色绑定只读与受控转链工具白名单，并开启会话能力不可变快照。
3. 严守 [🚧 AI 对话安全边界](/ai/security-boundaries)，绝不在 C 端对话中暴露任何 `ASSET_WRITE` 资产变更工具。
