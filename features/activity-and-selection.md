# 🎯 活动中心与 AI 选品库

除了用户主动查券，高复购的 CPS 业务离不开**高频官方活动运营**与**精细化选品货架**。AgenticCPS 提供「活动中心 + 选品主题库 + AI 选品工作台 + 商品主档与自有短链」完整运营工具链。

---

## 一、活动中心与官方会场同步

- **后台入口**：`frontend/admin-vue3/src/views/cps/activity/square/index.vue`（核心表 `cps_rebate_activity`）。
- **多源一键同步（`POST /admin-api/cps/rebate-activity/sync`）**：
  - 原生支持同步大淘客、好单库、聚推客、京东官方、淘宝闪购官方与穿山甲抖音等官方/聚合活动；
  - 区分 `CPS`、`CPA` 与 `CPS+CPA` 计费类型，自动过滤过期与未启用活动；
  - 支持平台 Tab 聚合（热门、美团、饿了么、抖音、本地生活、飞猪、拼多多、淘宝、京东）与热门/最新排序。
- **会员端活动转链安全保障**：`POST /app-api/cps/rebate-activity/promotion` 显式区分外部转链成功、站内落地回退与失败状态，杜绝把 `localhost` 或无效管理端地址伪装成可分发链接。

![CPS 活动中心](/img/screenshots/admin-activity-center.png)

---

## 二、选品主题库与 AI 选品工作台

### 1. 自定义选品主题（`cps_selection_theme` / `cps_selection_theme_item`）
- 支持运营按大促、人群或垂类（如“露营装备”、“租房好物”、“618 必买榜”）创建主题，配置规则 JSON 与商品排序；
- 支持一键从 **大淘客选品库** 或 **好单库特色栏目** 同步主题与商品快照（按 `themeId + platformCode + vendorCode + goodsId + goodsSign` 自动去重更新）；
- 发布前自动校验主题下存在启用商品；已发布主题可被 **MCP 工具（`cps_list_selection_themes` / `cps_recommend_from_selection_theme`）** 直接供 AI 导购调用。

### 2. AI 选品工作台与共振选品
- 结合规则评分与大模型文案能力：系统先由确定性规则评分完成商品排序（确保 LLM 不可用时依然稳定降级），再由 AI 生成选品理由与推荐语，且**文案绝不允许篡改价格、优惠券、佣金等第三方事实字段**。
- 配合 `cps_find_resonance_goods` 多来源共振选品能力，同时交叉比对综合榜、销量榜、高佣榜、2 小时热销与全天热销，快速锁定真正有爆发潜力的单品。

![AI 选品工作台](/img/screenshots/admin-ai-selection.png)

---

## 三、商品主档、券池、自有短链与漏斗复盘

- **商品主档与价格快照**：支持将选品主题商品一键导入 `cps_goods_master`，沉淀跨来源映射（`cps_goods_source_mapping`）与历史价格曲线（`cps_goods_price_snapshot`）。
- **自有短链与点击追踪**：运营可将生成的推广链接封装为平台自有短链，完整统计各渠道（公众号、社群、小红书、AI 导购卡片）的点击事件与下单转化漏斗，用数据持续优化选品策略。
