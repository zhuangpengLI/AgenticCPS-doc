# 🌐 场景 5：Agentic 三系统生态闭环（CPS × TokenHub × AIoT）

AgenticCPS 不仅能独立运行，更是整个 **Agentic 生态** 中“将真实消费与业务流量转化为可持续 AI 算力”的商业变现引擎。

---

## 一、三系统严格解耦的架构边界

为了让每个系统都保持小而美、可独立演进，三套系统绝不合并为巨型单体：

| 系统 | 核心职责 | 通信接口 |
| :--- | :--- | :--- |
| **AgenticAIoT** | 工业/园区设备接入、时序监控、异常告警与 AI 运维分析；当检测到耗材磨损或采购需求时触发场景推荐 | 调用 CPS MCP `cps_recommend_by_scene` |
| **AgenticCPS（本项目）** | 8 平台商品推荐与高佣转链、订单同步与可信归因、返利结算、资金冻结扣减与 25 个 MCP Tools | `/openapi/cps/**` + `/sse` |
| **AgenticTokenHub** | 多模型路由网关、Token 钱包主账本、API Key 配额、接收返利兑换入账与 AI 用量计费 | 接收 CPS OpenAPI 签名兑换请求 |

---

## 二、已落地的 P0 闭环：可用返利兑换 AI Token

日常消费或运营推广获得的返利，不再只能提现到银行卡——用户可直接将已结算的 **`AVAILABLE` 返利** 兑换为 **AgenticTokenHub** 的 AI Token，用于继续驱动大模型对话、写作、视频创作与 Agent 运维，形成 **「购物/导购产生返利 → 返利兑换 AI Token → AI 创造更多流量与转化」** 的自驱动飞轮。

<div class="cps-arch-figure">
  <img src="/img/arch/rebate-token-saga.svg" alt="返利兑换 AI Token 幂等 Saga 状态机" />
  <p>图 1：AgenticCPS × AgenticTokenHub 返利兑换 AI Token 的幂等 Saga 与资金安全防线</p>
</div>

---

## 三、兑换 Saga 容错与对账保障

1. **前置准入**：只能通过确定性 UI 页面由已登录会员发起，且只允许兑换已结算的 `AVAILABLE` 余额（未结算/冻结资金不可兑换）。
2. **本地冻结与幂等键**：创建本地兑换单，生成全局唯一 `X-Idempotency-Key`，通过 `CpsRebateAssetService` 冻结对应分值并落库 `cps_rebate_asset_ledger`。
3. **签名提交**：携带标准 OpenAPI 6 请求头（`X-App-Id` / `X-Tenant-Id` / `X-Timestamp` / `X-Nonce` / `X-Signature` / `X-Idempotency-Key`）向 `AgenticTokenHub` 提交入账请求。
4. **三态确定性收敛**：
   - **返回成功**：本地执行确认扣减，冻结转为实扣，Token 即时到账；
   - **明确业务失败**：自动触发本地解冻，资金完整退回 `AVAILABLE`；
   - **网络超时/未知状态**：保留 `PROCESSING` 状态与冻结额度，交由后台补偿对账任务按幂等键反查远端终态，彻底杜绝“扣了钱没给 Token”或“退了钱又给了 Token”的双重资损。
