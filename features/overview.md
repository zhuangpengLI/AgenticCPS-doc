# 🧭 核心功能全景图

AgenticCPS 将一个现代 CPS 返利与智能导购平台所需的运营、交易、分销、资金与 AI 能力，整合进同一套多租户架构中。

---

## 一、六大业务能力域一览

| 能力域 | 核心功能亮点 | 管理端 / 移动端 / 开放入口 |
| :--- | :--- | :--- |
| **1. 商品与返利工具箱** | 8 平台商品搜索、热搜/联想/图搜、跨平台比价、口令/链接解析、自动识别混合平台批量转链、淘礼金计划、CPS → AI 写作草稿联动 | 后台商品广场 & 工具箱、`mall-uniapp` 查券首页、`cps_search_goods` / `cps_compare_prices` |
| **2. 活动中心与 AI 选品** | 官方/聚合活动同步、自定义选品主题、AI 选品工作台、爆款/热销货架、历史价格趋势、商品主档、券池、自有短链与漏斗 | 后台活动中心 / 选品库 / AI 选品工作台、`/admin-api/cps/selection-theme` |
| **3. 推广员分销与返利引擎** | 6 级返利优先级计算、推广员申请/邀请关系/分销团队、多级分账规则、按分精准核算 | 后台推广员管理 + `mall-uniapp/pages/cps/promoter/` |
| **4. 订单同步与资金安全** | 多供应商并发订单同步与补偿、可信归因审计、人工订单申领、不可变资产台账、提现账户与安全风控、退款欠款追踪 | `CpsRebateAssetService`、`cps_rebate_asset_ledger`、Quartz 同步 Job |
| **5. CPX 任务与增长分析** | CPS 优先的 CPX 任务大厅、Tracking Link 归因、曝光/点击/线索/转化事件上报、增长漏斗、A/B 实验分流与 OpenAPI 鉴权 | 后台 CPX 看板、`/openapi/**`、6 个 `cpx_*` MCP 工具 |
| **6. AI 能力中心与 MCP** | 24 个 AI 模型平台、角色版本与不可变快照、治理型 Skill & 文件技能包、MCP 注册治理、RAG 知识库、Tinyflow 工作流、多模态创作与 25 个 MCP Tools | 后台 AI 大模型菜单、`mall-uniapp` AI 导购页、`/sse` |

---

## 二、核心界面实拍速览

### 管理后台核心工作台

<div class="cps-shot-grid">
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-home-dashboard.png" alt="经营数据看板" loading="lazy" />
    <div class="cps-shot-caption"><strong>经营总览看板</strong><span>GMV / 订单 / 佣金实时监控</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-rebate-toolbox.png" alt="返利工具箱" loading="lazy" />
    <div class="cps-shot-caption"><strong>返利工具箱</strong><span>万能解析 / 混合批量转链</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-activity-center.png" alt="CPS 活动中心" loading="lazy" />
    <div class="cps-shot-caption"><strong>活动中心</strong><span>CPS/CPA 活动卡片与一键同步</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-selection-library.png" alt="选品库" loading="lazy" />
    <div class="cps-shot-caption"><strong>选品主题库</strong><span>规则评分 / 第三方同步导入</span></div>
  </div>
</div>

### 会员移动端 H5（`mall-uniapp`）

<div class="cps-shot-grid" style="margin-top: 16px;">
  <div class="cps-shot-card mobile">
    <img src="/img/screenshots/mobile-home.png" alt="移动端查券转链首页" loading="lazy" />
    <div class="cps-shot-caption"><strong>查券转链首页</strong><span>跨平台搜券比价</span></div>
  </div>
  <div class="cps-shot-card mobile">
    <img src="/img/screenshots/mobile-rebate-workbench.png" alt="移动端返利工作台" loading="lazy" />
    <div class="cps-shot-caption"><strong>返利工作台</strong><span>订单追踪 / 返利明细 / 提现</span></div>
  </div>
  <div class="cps-shot-card mobile">
    <img src="/img/screenshots/mobile-profile.png" alt="移动端个人中心" loading="lazy" />
    <div class="cps-shot-caption"><strong>会员中心</strong><span>推广分销 / AI 导购入口</span></div>
  </div>
</div>

---

## 三、深度阅读入口

- [🔎 商品比价与返利工具箱](/features/goods-and-toolbox)
- [🎯 活动中心与 AI 选品库](/features/activity-and-selection)
- [💰 推广分销与 6 级返利规则（含在线模拟器）](/features/distributor-and-rebate)
- [🛡️ 订单归因与资金安全基线](/features/order-and-funds-safety)
- [📈 CPX 任务、增长分析与 OpenAPI（含签名调试器）](/features/cpx-and-growth)
