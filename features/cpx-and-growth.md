# 📈 CPX 任务、增长分析与 OpenAPI

除了传统电商 SKU 返利，AgenticCPS 进一步拓展了 **CPS 主导型 CPX（CPA/CPL/CPS）任务体系**、**全链路增长分析**与**标准化服务间 OpenAPI**，方便将返利与推广能力无缝嵌入外部业务系统。

---

## 一、CPX 任务大厅与运营资料库

后端在 `qiji-module-cps-biz` 中落地了完整的 CPX 数据模型（`cpx_task`、`cpx_offer`、`cpx_material`、`cpx_article`、`cpx_platform_profile`、`cpx_tracking_link`、`cpx_event`、`cpx_conversion`、`cpx_settlement_record`、`cpx_lead_detail`）：

- **任务大厅与 Offer 管理**：统一承接电商活动、拉新任务、线索推广与内容分发任务。
- **Tracking Link 归因追踪**：支持通过后台、会员端或 MCP 工具（`cpx_generate_tracking_link`）为会员生成带可信归因标识的跟踪链接。
- **转化事件上报**：通过 `/openapi/**` 接收外部渠道上报的曝光（Impression）、点击（Click）、线索（Lead）与动作/转化（Conversion）事件。
- **资讯与教程库**：配套运营资讯与平台对接资料，并暴露 `cpx_search_articles` 工具供 AI 助手实时检索答疑。

---

## 二、增长分析、风险监控与实验分流

- **渠道与活动漏斗**：贯通「曝光 → 点击 → 转链 → 下单 → 结算」全链路转化统计。
- **风险监控与异常告警**：监控刷单异常、高频异常转链、退款率飙升与 Token 对账差异。
- **实验分流（A/B Testing）**：支持对不同选品策略、返利阶梯或导购 Prompt 进行分流对照，用真实转化率指导业务决策。

---

## 三、服务间 OpenAPI 鉴权与幂等规范

AgenticCPS 与 `AgenticTokenHub`、`AgenticAIoT` 或第三方合作系统之间的 `/openapi/**` 服务间通信，统一采用 **6 个标准请求头** 实现身份认证、防重放与幂等保护：

| 请求头 | 必填 | 作用说明 |
| :--- | :---: | :--- |
| `X-App-Id` | ✅ | 调用方应用标识 |
| `X-Tenant-Id` | ✅ | 多租户标识，严格隔离租户资产与订单 |
| `X-Timestamp` | ✅ | Unix 秒级时间戳，用于防重放时间窗口校验 |
| `X-Nonce` | ✅ | 单次请求随机串，配合时间戳防重放 |
| `X-Idempotency-Key` | ✅ | 全局幂等键，保证资金冻结/扣减/事件上报重试不重复记账 |
| `X-Signature` | ✅ | 基于应用密钥计算的 HMAC-SHA256 签名 |

---

## 四、在线 OpenAPI 请求头与签名调试器

使用下方纯本地工具，快速体验 6 请求头构造、HMAC-SHA256 签名计算并一键复制 `curl` 调试命令：

<OpenApiSignGenerator />
