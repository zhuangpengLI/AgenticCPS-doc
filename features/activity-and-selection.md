---
title: 活动中心与 AI 智能选品
description: 运营人员可从活动中心同步会场，创建选品主题，用 AI 整理推荐理由，并跟踪推广链接和订单表现。
---

# 活动中心与 AI 选品库 {#🎯-活动中心与-ai-选品库}

做节日专题时，可以把联盟会场和自选商品分开维护。会场沿用平台规则，主题由运营人员决定展示哪些商品。开始前准备好[已启用的活动或选品通道](/platforms/overview)、后台操作权限和推广位。

## 一、活动中心与官方会场同步

1. 在管理后台打开活动中心，选择目标平台与已授权的活动来源。同步操作需要 `cps:rebate-activity:update` 权限。
2. 同步后检查新增或更新的活动，核对有效期、平台、计费方式和启用状态。若没有新增，先看是否已有同一活动，再确认账号权限及筛选日期。
3. 选择有效活动生成推广物料，打开链接确认落地场景。结果若是站内页面或失败提示，请勿当作外部推广链接分发。

![活动中心的平台分类、活动卡片与同步入口](/img/screenshots/admin-activity-center.png)

技术对照：后台同步使用 `POST /admin-api/cps/rebate-activity/sync`，会员生成活动推广物料使用 `POST /app-api/cps/rebate-activity/promotion`。两者都属于产品内部接口。

## 二、选品主题库与 AI 选品工作台

### 1. 自定义选品主题 {#_1-自定义选品主题-cps-selection-theme-cps-selection-theme-item}

以「周末露营」为例，新建主题，按人群和预算挑选商品。使用支持选品库的供应商导入时，请核对来源、商品标识和排序。保留至少一个可用商品，再发布并检查前台展示。

![选品库中的主题、商品及管理操作](/img/screenshots/admin-selection-library.png)

已发布主题可供已授权的 `cps_list_selection_themes` 和 `cps_recommend_from_selection_theme` 工具使用。若助手找不到主题，检查租户、发布状态及工具授权。

### 2. AI 选品工作台与共振选品

使用规则筛出候选商品，再让 AI 起草推荐理由。若要了解商品是否在多个来源同时出现，可用 `cps_find_resonance_goods` 查看交叉结果。榜单重合不能证明未来销量。

发布前由运营核实价格、券有效期、规格和推广渠道，AI 不直接操作会员资产。查看[AI 能力及使用边界](/ai/security-boundaries)。

![AI 选品工作台中的候选商品与推荐信息](/img/screenshots/admin-ai-selection.png)

## 三、商品主档、券池、自有短链与漏斗复盘

商品主档、来源映射及价格快照可用于跟踪同一商品的变化。用[返利工具箱](/features/goods-and-toolbox)核验优惠券并生成推广链接，按渠道记录自有短链的点击情况。复盘时分开看点击、订单、有效归因和实际结算，最终以[订单与资金台账](/features/order-and-funds-safety)为准。
