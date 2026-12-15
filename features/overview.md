---
title: 产品功能中心
description: 从商品搜索、推广转链到订单返利，按运营任务查看 AgenticCPS 的功能、界面截图、AI 工具与版本差异。
---

# 产品功能中心 {#🧭-核心功能全景图}

第一次评估 AgenticCPS，可以先在[在线演示](/community/showcase)看后台和手机端如何配合，再按实际业务选择功能。已经使用系统的团队可直接查[版本对比表](#feature-matrix)。

## 一、从日常任务找到功能 {#一、八大核心产品特点}

| 想解决的问题 | 操作入口 |
| --- | --- |
| 不清楚该申请哪家联盟 | [按所需能力选通道](/platforms/overview#platform-matrix) |
| 顾客发来一个商品链接 | [查券、比价并生成推广物料](/features/goods-and-toolbox) |
| 想做一期大促专题 | [同步会场并维护选品清单](/features/activity-and-selection) |
| 不同会员适用不同返利 | [模拟六级比例优先顺序](/features/distributor-and-rebate#rebate-sim) |
| 有订单却没看到返利 | [逐步检查同步、归因和台账](/features/order-and-funds-safety) |
| 需要根据预算给客户推荐 | [配置 AI 导购和知识库](/ai/capability-center) |
| 希望在自有应用里接入工具 | [区分 CPX OpenAPI、应用内部接口和 MCP](/developer/overview) |
| 要在自有服务器独立运营 | [查看部署准备及运维要求](/deploy/production) |

## 二、三步开始使用 {#二、三步轻松上线运营}

1. **体验流程**。在演示环境打开工具箱与会员 H5，确认团队和用户各自需要的入口。
2. **部署与授权**。阅读[快速开始](/guide/quick-start)，在自己的测试环境[配置平台和推广位](/platforms/onboarding-center)，确认所需业务已获得上游权限。
3. **验证订单**。用获准的样本检查转链、同步、会员映射与结算结果，再逐步扩展平台和场景。

## 三、六大业务能力域一览

| 业务模块 | 运营人员可以做什么 | 核对重点 |
| --- | --- | --- |
| 商品与工具箱 | 搜索、比价、批量转链、制作推广图 | 目标规格、优惠有效期、实际推广位 |
| 活动与选品 | 同步会场、整理主题、生成推荐草稿 | 活动状态、商品快照与实时价格差异 |
| 会员与分销 | 区分会员等级、审核推广员、查看团队 | 规则匹配顺序与邀请关系 |
| 订单与返利 | 查看同步结果、核验申领、追踪售后与提现 | 归因证据、业务单号和资产变化 |
| CPX 增长 | 配置任务、追踪推广来源和转化 | 事件口径与去重 |
| AI 与 MCP | 维护知识库、配置工作流、向 Agent 授权工具 | 工具权限及资产操作边界 |

## 四、功能明细与版本说明 {#四、全量-11-大类-76-项功能明细与版本说明}

用关键词或分类筛选功能，查看相应说明。功能清单用于产品选型，具体账号权限需要另外申请。报价及服务细节见[版本与价格](/pricing)。

<FeaturePricingMatrix :show-cards="false" matrix-title="功能清单与版本对比" />

## 五、核心界面实拍速览

### 管理后台核心工作台

<div class="cps-shot-grid">
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-home-dashboard.png" alt="经营数据看板" loading="lazy" />
    <div class="cps-shot-caption"><strong>经营总览看板</strong><span>查看成交、订单与佣金统计</span></div>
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

## 六、分模块深度阅读入口

- [商品比价与返利工具箱](/features/goods-and-toolbox)
- [活动中心与 AI 选品库](/features/activity-and-selection)
- [推广员分销与返利规则](/features/distributor-and-rebate)
- [订单归因与资金台账](/features/order-and-funds-safety)
- [CPX 任务、增长分析与 OpenAPI](/features/cpx-and-growth)
- [MCP 工具浏览器](/ai/mcp-server#mcp-explorer)
