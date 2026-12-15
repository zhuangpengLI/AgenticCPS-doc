# 🧭 核心功能全景图

AgenticCPS 将现代 CPS 联盟返利与 AI 智能导购所需的 **全平台通道、运营工具箱、活动选品、推广分销、金融级资金台账、Spring AI 2.0 能力中心与 MCP 协议** 整合进同一套私有化多租户底座，既能作为独立三端返利商城运营，也能成为 AI Agent 的可信交易与导购中枢。

---

## 一、八大核心产品特点

<div class="cps-highlights-grid">
  <div class="cps-highlight-card">
    <div class="cps-highlight-icon">🔌</div>
    <h4>8 大平台 × 5 大供应商</h4>
    <p>全覆盖淘宝、京东、拼多多、唯品会、抖音、美团、淘宝闪购、滴滴出行，兼容官方直连与大淘客/好单库/订单侠/聚推客/穿山甲主备热切换。</p>
  </div>
  <div class="cps-highlight-card">
    <div class="cps-highlight-icon">🚀</div>
    <h4>零门槛极速冷启动</h4>
    <p>无需企业软著与高额保证金，推荐「大淘客 + 好单库/订单侠 + 聚推客」组合 1 天跑通全链路，成长期一键热切官方直连。</p>
  </div>
  <div class="cps-highlight-card">
    <div class="cps-highlight-icon">🧰</div>
    <h4>高效运营返利工具箱</h4>
    <p>支持跨平台并发搜券比价、万能口令解析、混合平台 20 条智能批量转链、优惠券实时校验与 CPS → AI 写作草稿联动。</p>
  </div>
  <div class="cps-highlight-card">
    <div class="cps-highlight-icon">💰</div>
    <h4>6 级返利与裂变分销</h4>
    <p>精准 6 级返利优先级引擎 + 推广员申请/锁粉/多级分账（后台 + H5 双端），按“分”整数核算，让老客变成自发推广员。</p>
  </div>
  <div class="cps-highlight-card">
    <div class="cps-highlight-icon">🛡️</div>
    <h4>金融级归因与资金安全</h4>
    <p>多供应商并发订单同步、退款冲红、未归属订单人工申领、不可变资产台账与服务端登录态防越权，杜绝资损与薅羊毛。</p>
  </div>
  <div class="cps-highlight-card">
    <div class="cps-highlight-icon">🧠</div>
    <h4>24 AI 模型与多模态套件</h4>
    <p>内置 Spring AI 2.0 能力中心、治理型 Skill、RAG 知识库、Tinyflow 工作流，以及 AI 写作/绘图/视频/短剧/TTS/OCR 全套创作工具。</p>
  </div>
  <div class="cps-highlight-card">
    <div class="cps-highlight-icon">🤖</div>
    <h4>25 MCP Tools 与生态闭环</h4>
    <p>暴露标准 SSE MCP Server 直连 Claude/Cursor/Codex，严守 AI 对话零资产变更红线；支持可用返利经幂等 Saga 兑换 AI Token。</p>
  </div>
  <div class="cps-highlight-card">
    <div class="cps-highlight-icon">🏢</div>
    <h4>三端私有部署 · 零抽成</h4>
    <p>PC 后台 + 会员 H5/小程序 + 移动管理端三端一体，独立数据库与私有化部署，商业版 ¥888/年，无任何平台交易抽成。</p>
  </div>
</div>

---

## 二、三步轻松上线运营

<div class="cps-steps-grid">
  <div class="cps-step-card">
    <div class="cps-step-num">1</div>
    <h4>Docker 10 分钟一键部署</h4>
    <p>2 核 4G 服务器即可运行，执行打包与 <code>deploy.sh</code> 脚本一键拉起 MySQL 8、Redis、Java 后端与前后端 H5 服务。</p>
  </div>
  <div class="cps-step-card">
    <div class="cps-step-num">2</div>
    <h4>五步向导配置联盟通道</h4>
    <p>打开「平台配置中心」可视化填入聚合商或官方密钥，点击一键连接自检与热发布，立即打通搜券、转链与订单同步。</p>
  </div>
  <div class="cps-step-card">
    <div class="cps-step-num">3</div>
    <h4>开启选品、分销与 AI 导购</h4>
    <p>同步官方活动与选品主题、设定 6 级返利比例、配置 AI 导购角色或对接外部 MCP Agent，正式开启多端返利变现。</p>
  </div>
</div>

---

## 三、六大业务能力域一览

| 能力域 | 核心功能亮点 | 管理端 / 移动端 / 开放入口 |
| :--- | :--- | :--- |
| **1. 商品与返利工具箱** | 8 平台商品搜索、热搜/联想/图搜、跨平台比价、口令/链接解析、自动识别混合平台批量转链、淘礼金计划、CPS → AI 写作草稿联动 | 后台商品广场 & 工具箱、`mall-uniapp` 查券首页、`cps_search_goods` / `cps_compare_prices` |
| **2. 活动中心与 AI 选品** | 官方/聚合活动同步、自定义选品主题、AI 选品工作台、爆款/热销货架、历史价格趋势、商品主档、券池、自有短链与漏斗 | 后台活动中心 / 选品库 / AI 选品工作台、`/admin-api/cps/selection-theme` |
| **3. 推广员分销与返利引擎** | 6 级返利优先级计算、推广员申请/邀请关系/分销团队、多级分账规则、按分精准核算 | 后台推广员管理 + `mall-uniapp/pages/cps/promoter/` |
| **4. 订单同步与资金安全** | 多供应商并发订单同步与补偿、可信归因审计、人工订单申领、不可变资产台账、提现账户与安全风控、退款欠款追踪 | `CpsRebateAssetService`、`cps_rebate_asset_ledger`、Quartz 同步 Job |
| **5. CPX 任务与增长分析** | CPS 优先的 CPX 任务大厅、Tracking Link 归因、曝光/点击/线索/转化事件上报、增长漏斗、A/B 实验分流与 OpenAPI 鉴权 | 后台 CPX 看板、`/openapi/**`、6 个 `cpx_*` MCP 工具 |
| **6. AI 能力中心与 MCP** | 24 个 AI 模型平台、角色版本与不可变快照、治理型 Skill & 文件技能包、MCP 注册治理、RAG 知识库、Tinyflow 工作流、多模态创作与 25 个 MCP Tools | 后台 AI 大模型菜单、`mall-uniapp` AI 导购页、`/sse` |

---

## 四、全量 11 大类 76 项功能明细与版本说明

可按功能分类筛选、关键词搜索，或点击每项右侧的 `?` 图标展开详细业务说明与技术要点；如需了解完整商业授权报价与定制方案，请前往 [💎 版本与价格方案](/pricing)。

<FeaturePricingMatrix :show-cards="false" matrix-title="AgenticCPS 全模块功能清单与版本支持一览" />

---

## 五、核心界面实拍速览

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

## 六、分模块深度阅读入口

- [💎 版本与价格方案（¥0 学习版 / ¥888/年 商业版 / 企业买断定制）](/pricing)
- [🔎 商品比价与返利工具箱](/features/goods-and-toolbox)
- [🎯 活动中心与 AI 选品库](/features/activity-and-selection)
- [💰 推广分销与 6 级返利规则（含在线模拟器）](/features/distributor-and-rebate)
- [🛡️ 订单归因与资金安全基线](/features/order-and-funds-safety)
- [📈 CPX 任务、增长分析与 OpenAPI（含签名调试器）](/features/cpx-and-growth)
