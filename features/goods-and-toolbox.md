# 🔎 商品比价与返利工具箱

AgenticCPS 将日常最高频的**商品搜索、全网比价、口令解析、混合平台转链与 AI 文案撰写**收敛为双端统一体验：运营人员在 PC 后台使用「商品广场 + 返利工具箱」，会员在移动端 H5 使用「查券转链首页 + 详情比价」。

![返利工具箱](/img/screenshots/admin-rebate-toolbox.png)

---

## 一、商品广场与跨平台搜券比价

- **多维召回能力**：
  - 关键词聚合搜索（支持指定单平台或全平台并发检索，自动跳过不支持通用搜索的平台如 `didi`）；
  - 大淘客热搜 Top100（`/hot-keywords`）、搜索联想词（`/suggestions`）与以图搜货（`/search-by-image`）；
  - 跨平台同款比价（`/app-api/cps/goods/compare`），按**券后价、预估返利与到手净价**智能排序；
  - 好单库外部历史价格参考与游标分页，帮助运营与消费者识别真实好价。
- **数据边界原则**：搜索结果、价格快照与商品主档（`cps_goods_master` / `cps_goods_price_snapshot`）仅用于买前导购与选品参考，**不作为订单佣金或返利入账事实**。

![返利商品广场](/img/screenshots/admin-selection-square.png)

---

## 二、返利工具箱 7 大运营利器

管理后台入口：`frontend/admin-vue3/src/views/cps/toolbox/index.vue`（同时收敛了原独立查券页），一站式提供：

1. **万能转链与自动识别平台**：粘贴任意淘宝、京东、拼多多、唯品会或抖音商品链接/口令，自动识别平台并调用当前主供应商生成高佣链接、短链与淘口令。
2. **混合平台智能批量转链（`/admin-api/cps/goods/batch-transfer`）**：
   - 一次最多支持 20 条混合不同平台的商品文案或链接；
   - 自动忽略空行并保留原始序号，单条失败不阻断整批，逐条返回成功物料或失败原因。
3. **纯解析不落链（`/admin-api/cps/goods/parse`）**：仅提取商品信息、券面额与预估佣金，不生成多余转链记录。
4. **归属检测（`/ownership-check`）**：快速检测外部链接/口令当前归属的推广位与渠道信息。
5. **优惠券实时校验（`/coupon-query`）**：核验券有效期、门槛与剩余量，避免社群发“死券”。
6. **淘礼金运营计划（`/cash-gift/plan`）**：用于淘礼金预算测算与运营计划编排（默认不直接触发资金发放，防止误发资损）。
7. **CPS → AI 推广草稿联动（`ai-handoff`）**：在工具箱或选品页选中商品后，一键将结构化商品卖点、券后价与推广链接推送至 **AI 写作模块**，秒生成适配微信社群、朋友圈、小红书或公众号的带货文案。

---

## 三、会员端安全归因设计

移动端 H5（`mall-uniapp/pages/commission/goods.vue` 与 `goods-detail.vue`）调用 `/app-api/cps/goods/*` 执行解析与转链时：
- **强制读取服务端登录态**（`SecurityFrameworkUtils.getLoginUserId()`），完全忽略请求体中可能伪造的 `memberId`；
- 转链时同步持久化归因证据（`platformCode`、`vendorCode`、`goodsId`、`pid`、`relationId` / `specialId` / `sid`、`memberId`），为后续订单自动分账提供可审计闭环。
