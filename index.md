---
layout: home

hero:
  name: "AgenticCPS"
  text: "AI 原生 CPS 联盟返利与智能导购平台"
  tagline: "面向一人公司和小团队：聚合 8 大电商生活平台、5 大聚合供应商与 25 个 MCP Tools，让运营与 AI Agent 共用一套可审计返利底座"
  image:
    src: /img/logo.svg
    alt: AgenticCPS Logo
  actions:
    - theme: brand
      text: 🚀 10 分钟快速上手
      link: /guide/quick-start
    - theme: alt
      text: 🌐 在线体验演示
      link: /community/showcase
    - theme: alt
      text: 🔌 8 大平台接入
      link: /platforms/overview
    - theme: alt
      text: 🤖 25 个 MCP 工具
      link: /ai/mcp-server
    - theme: alt
      text: ⭐ GitHub 仓库
      link: https://github.com/zhuangpengLI/AgenticCPS

features:
  - icon: 🔌
    title: 8 大平台 × 5 大供应商双通道
    details: 原生适配淘宝、京东、拼多多、唯品会、抖音、美团、淘宝闪购、滴滴出行，兼容官方直连与大淘客/好单库/订单侠/聚推客/穿山甲，支持主备热切换与智能兜底。
  - icon: 🧰
    title: 返利工具箱与 AI 运营选品
    details: 集成万能转链、混合平台智能批量转链、口令解析、活动中心、自定义选品主题、AI 选品工作台、自有短链与 CPS → AI 写作推广草稿联动（ai-handoff）。
  - icon: 🛡️
    title: 资金安全台账与可信归因
    details: 多供应商并发订单同步与状态机流转，金额按分整数存储，所有返利冻结、解冻、扣减、提现与 Token 兑换统一写入不可变台账；严格隔离营销快照与资产事实。
  - icon: 💰
    title: 推广员分销与 CPX 增长闭环
    details: 内置 6 级返利优先级规则引擎、推广员团队与多级分账（后台 + 移动端 H5），配套 CPX 任务大厅、Tracking Link、漏斗分析与 OpenAPI 签名鉴权。
  - icon: 🧠
    title: Spring AI 2.0 能力中心与多模态
    details: 接入通义千问、DeepSeek、豆包、OpenAI、Claude 等 24 个 AI 平台；内置治理型 Skill、文件技能包、RAG 知识库、Tinyflow 可视化工作流与多模态创作套件。
  - icon: 🤖
    title: MCP 原生与 Agentic 生态闭环
    details: 内置 Spring AI MCP Server 暴露 25 个结构化工具，严守 AI 对话零资产变更红线；支持可用返利经幂等 Saga 兑换 AgenticTokenHub AI Token。
---

<script setup>
import { withBase } from 'vitepress'
</script>

<!-- Trust Bar 核心数据背书 -->
<div class="cps-trust-bar">
  <div class="cps-trust-item">
    <div class="cps-trust-num">8 大平台</div>
    <div class="cps-trust-label">淘 / 京 / 拼 / 唯 / 抖 / 美 / 闪购 / 滴滴</div>
  </div>
  <div class="cps-trust-item">
    <div class="cps-trust-num">5 大供应商</div>
    <div class="cps-trust-label">零门槛聚合与官方直连主备切换</div>
  </div>
  <div class="cps-trust-item">
    <div class="cps-trust-num">24 AI 平台</div>
    <div class="cps-trust-label">Spring AI 2.0.1 + 多模态创作</div>
  </div>
  <div class="cps-trust-item">
    <div class="cps-trust-num">25 MCP 工具</div>
    <div class="cps-trust-label">Claude / Cursor / Codex 原生直连</div>
  </div>
  <div class="cps-trust-item">
    <div class="cps-trust-num">三端一体</div>
    <div class="cps-trust-label">Vue3 后台 + 管理端/商城 UniApp</div>
  </div>
  <div class="cps-trust-item">
    <div class="cps-trust-num">AGPL-3.0</div>
    <div class="cps-trust-label">Java 25 + Spring Boot 4.1.2 开源</div>
  </div>
</div>

<!-- 在线演示与界面实拍画廊 -->
<div class="cps-section">
  <div class="cps-section-head">
    <h2>🖥️ 在线演示与真实界面预览</h2>
    <p>无需先搭环境，直接在线体验管理后台与移动端 H5 全套流程（沙箱演示数据定期重置，请勿录入真实生产密钥）</p>
  </div>

  <div class="cps-demo-banner">
    <div>
      <strong style="font-size: 16px; color: var(--vp-c-text-1);">🌐 即刻体验 AgenticCPS 沙箱环境</strong>
      <div style="font-size: 13px; color: var(--vp-c-text-2); margin-top: 4px;">
        完整开放平台配置中心五步向导、返利工具箱、AI 选品工作台与移动端查券转链体验
      </div>
    </div>
    <div class="cps-demo-actions">
      <a class="cps-btn-pill primary" href="http://106.75.236.70/index" target="_blank" rel="noopener noreferrer">💻 打开管理后台演示 →</a>
      <a class="cps-btn-pill secondary" href="http://106.75.236.70/h5/" target="_blank" rel="noopener noreferrer">📱 体验移动端 H5 →</a>
      <a class="cps-btn-pill secondary" :href="withBase('/community/showcase.html')">🖼️ 查看更多实拍截图</a>
    </div>
  </div>

  <div class="cps-shot-grid">
    <div class="cps-shot-card">
      <img src="/img/screenshots/admin-ai-assistant.png" alt="AgenticCPS AI 联盟助手" loading="lazy" />
      <div class="cps-shot-caption"><strong>AI 联盟助手</strong><span>自然语言选品与导购</span></div>
    </div>
    <div class="cps-shot-card">
      <img src="/img/screenshots/admin-rebate-toolbox.png" alt="AgenticCPS 返利工具箱" loading="lazy" />
      <div class="cps-shot-caption"><strong>返利工具箱</strong><span>混合转链 / 解析 / AI 文案</span></div>
    </div>
    <div class="cps-shot-card">
      <img src="/img/screenshots/admin-platform-config.png" alt="AgenticCPS 平台配置中心" loading="lazy" />
      <div class="cps-shot-caption"><strong>平台配置中心</strong><span>五步向导 / 主备热切换</span></div>
    </div>
    <div class="cps-shot-card">
      <img src="/img/screenshots/admin-ai-selection.png" alt="AgenticCPS AI 选品工作台" loading="lazy" />
      <div class="cps-shot-caption"><strong>AI 选品工作台</strong><span>共振选品 / 智能推荐</span></div>
    </div>
  </div>
</div>

<!-- 6 大典型落地场景 -->
<div class="cps-section">
<div class="cps-section-head">
<h2>💼 谁在使用？典型落地场景与商业闭环</h2>
<p>从一人公司副业变现到企业级 AI 导购中台，一套可审计架构平滑支撑业务演进</p>
</div>
<div class="cps-card-grid">
<div class="cps-case-card">
<div>
<div class="cps-case-icon">👤</div>
<h3><a :href="withBase('/cases/solo-entrepreneur.html')">一人公司经营多平台返利</a></h3>
<p>告别在多个联盟后台之间来回切换和手工 Excel 算账，使用零门槛聚合通道快速上线公众号、社群与 H5 返利商城。</p>
</div>
<a class="cps-case-link" :href="withBase('/cases/solo-entrepreneur.html')">查看落地方案 →</a>
</div>
<div class="cps-case-card">
<div>
<div class="cps-case-icon">🤖</div>
<h3><a :href="withBase('/cases/ai-shopping-agent.html')">搭建 AI 智能导购助手</a></h3>
<p>通过内置 25 个 MCP Tools，为聊天应用、Cursor/Codex 或自研智能体直接注入跨平台搜券、比价、决策与可信归因转链。</p>
</div>
<a class="cps-case-link" :href="withBase('/cases/ai-shopping-agent.html')">查看 MCP 实战 →</a>
</div>
<div class="cps-case-card">
<div>
<div class="cps-case-icon">📣</div>
<h3><a :href="withBase('/cases/ops-selection-team.html')">社群与内容运营选品增效</a></h3>
<p>活动中心拉取官方会场，选品库与 AI 工作台沉淀主题商品，一键联动 AI 写作生成带货文案并用自有短链复盘转化漏斗。</p>
</div>
<a class="cps-case-link" :href="withBase('/cases/ops-selection-team.html')">查看运营方案 →</a>
</div>
<div class="cps-case-card">
<div>
<div class="cps-case-icon">🔗</div>
<h3><a :href="withBase('/cases/platform-integration.html')">既有社区 / 商城扩展联盟能力</a></h3>
<p>通过标准 App API、HMAC 签名 OpenAPI 或 MCP 低耦合接入返利与商品推荐能力，复用多租户、订单归因与资金风控。</p>
</div>
<a class="cps-case-link" :href="withBase('/cases/platform-integration.html')">查看集成架构 →</a>
</div>
<div class="cps-case-card">
<div>
<div class="cps-case-icon">🌐</div>
<h3><a :href="withBase('/cases/agentic-ecosystem.html')">返利兑换 AI Token 生态闭环</a></h3>
<p>将已结算的 <code>AVAILABLE</code> CPS 返利经冻结、幂等提交与审计台账兑换为 AgenticTokenHub 的 AI Token，实现“消费反哺 AI 算力”。</p>
</div>
<a class="cps-case-link" :href="withBase('/cases/agentic-ecosystem.html')">查看生态闭环 →</a>
</div>
<div class="cps-case-card">
<div>
<div class="cps-case-icon">⚡</div>
<h3><a :href="withBase('/guide/vibe-coding.html')">Vibe Coding 与 AI 自主迭代</a></h3>
<p>内置清晰项目地图、TDD 契约测试与 Playwright/Midscene E2E 闭环，让一人团队借助 AI 编程高效扩展新平台与定制模板。</p>
</div>
<a class="cps-case-link" :href="withBase('/guide/vibe-coding.html')">查看协作工作流 →</a>
</div>
</div>
</div>

<!-- 竞品与方案对比 -->
<div class="cps-section">
  <div class="cps-section-head">
    <h2>⚖️ 核心方案对比与差异化优势</h2>
    <p>为什么 AI 时代的一人公司与小团队更需要开源、双通道且具备严格资金安全边界的 CPS 底座？</p>
  </div>

| 评估维度 | 传统单平台淘客源码 | 闭源商业 SaaS 返利工具 | **AgenticCPS AI 原生开源平台** |
| :--- | :--- | :--- | :--- |
| **平台与通道灵活性** | 强绑定单一联盟或聚合商，挂了就停摆 | 按通道额外收费，难自定义策略 | **8 平台官方直连 + 5 聚合商双通道主备切换** |
| **AI 与 MCP 能力** | 无原生 AI 能力，外挂脚本脆弱 | 仅固定文案模板，不可开放编排 | **Spring AI 2.0 + 24 模型 + 25 MCP Tools + 工作流** |
| **资金与归因安全** | 常见请求体信任 userId、无审计台账 | 资金与数据黑盒托管，不可自审 | **服务端可信上下文 + 分账台账 + AI 资产只读红线** |
| **二次开发与数据主权** | 代码老旧、缺乏测试与架构文档 | 无法私有化定制，数据难导出 | **Java 25 / Spring Boot 4 + Vue 3.5 + TDD/E2E 全开源** |
| **冷启动成本** | 自己逐个对接 API 与资质门槛高 | 持续年费 + 订单抽成 | **零软著聚合组合 10 分钟跑通，成长后平滑切官方** |
| **生态扩展能力** | 孤立返利站点，缺少长期资产联动 | 局限于单一导购场景 | **原生对接 AgenticTokenHub（兑 Token）与 AgenticAIoT** |

</div>

<!-- 高频 FAQ -->
<div class="cps-section">
  <div class="cps-section-head">
    <h2>❓ 常见问题与快速解答 (FAQ)</h2>
    <p>新手上路、平台准入、资金安全与开源协议一站式答疑</p>
  </div>

::: details 1. 没有企业营业执照、软著或高额保证金，个人能跑通 AgenticCPS 吗？
**完全可以。** AgenticCPS 采用「平台适配器 + 供应商客户端」双层解耦架构。个人或初创团队推荐使用零门槛组合 **「大淘客 + 好单库/订单侠 + 聚推客」**（免软著、免保证金）即可在 10 分钟内跑通淘宝、京东、拼多多、唯品会以及外卖/出行活动；等业务具备规模和资质后，直接在「平台配置中心」一键热切换为各平台官方直连，并将聚合通道保留为容灾备用。详见 [8 平台 × 5 供应商选型矩阵](/platforms/overview)。
:::

::: details 2. AI 对话调用 MCP 工具时，会不会因为模型幻觉导致误扣返利、非法提现或修改余额？
**绝不会。** AgenticCPS 在架构层写死了 **AI 对话零资产变更红线**：对话域内涉及余额和兑换状态的工具严格限定为只读查询（`cps_get_rebate_balance`、`cps_query_exchange_status`），禁止将资产写工具绑定至普通 AI 对话角色；且严格拒绝模型或请求体伪造 `memberId`/`userId`/`tenantId`。所有真实资金变动都必须通过确定性 UI 页面、登录态鉴权与幂等 Saga 状态机完成。详见 [AI 安全边界与风控红线](/ai/security-boundaries)。
:::

::: details 3. 如何把 AgenticCPS 接入 Claude、Cursor 或 Codex 等外部 AI Agent？
后端内置基于 `spring-ai-starter-mcp-server-webmvc` 的同步 MCP Server（服务名 `cps-mcp-server`），默认暴露 SSE 端点 `/sse` 和 25 个结构化工具。你可以直接在 [25 MCP 工具浏览器](/ai/mcp-server#mcp-explorer) 一键生成客户端 JSON 配置并复制使用。
:::

::: details 4. 私有化部署最低需要什么配置？支持 Docker 一键启动吗？
支持。源码机执行 `build-package.sh`（Linux/macOS）或 `build-package.ps1`（Windows）即可生成自包含的 `backend/script/docker` 目录，上传至仅安装 Docker 的服务器（建议 **2 核 4G 内存、20G 磁盘起**），修改 `docker.env` 强密码后执行 `bash deploy.sh` 即可一键拉起 MySQL 8、Redis、后端与前后端 H5 服务。详见 [Docker Compose 一键部署](/deploy/docker-compose)。
:::

::: details 5. AGPL-3.0 开源协议允许商业使用吗？有哪些注意事项？
允许个人学习、企业内部使用、商业二次开发及对外提供 SaaS 服务；但如果你修改了源码并对外提供网络服务，依据 AGPL-3.0 协议需同步开源你的修改部分，**禁止闭源商业化分发**。详见 [AGPL-3.0 协议解读](/community/license)。
:::

</div>

<!-- 底部社群与商业合作 -->
<div class="cps-section" style="margin-bottom: 56px;">
  <div class="cps-section-head">
    <h2>🤝 交流社区、广告合作与功能悬赏</h2>
    <p>和一人公司创业者、CPS 运营专家与 AI Agent 开发者一起交流共建</p>
  </div>

  <div class="cps-card-grid">
    <div class="cps-case-card">
      <div>
        <div class="cps-case-icon">💬</div>
        <h3><a :href="withBase('/community/community.html')">加入微信群与知识星球</a></h3>
        <p>微信技术交流群免费答疑与同步迭代动态；知识星球提供完整部署实战、源码解析与一人公司 Vibe Coding 经验分享。</p>
      </div>
      <a class="cps-case-link" :href="withBase('/community/community.html')">扫码加入社区 →</a>
    </div>
    <div class="cps-case-card">
      <div>
        <div class="cps-case-icon">📢</div>
        <h3><a :href="withBase('/community/sponsor-and-ads.html')">广告位招商与资源互换</a></h3>
        <p>面向云厂商、大模型 API、联盟平台、SaaS 工具与开源项目开放黄金展位、演示站推荐位及开发者生态友链互换。</p>
      </div>
      <a class="cps-case-link" :href="withBase('/community/sponsor-and-ads.html')">查看合作方案 →</a>
    </div>
    <div class="cps-case-card">
      <div>
        <div class="cps-case-icon">🎁</div>
        <h3><a :href="withBase('/community/sponsor-and-ads.html#功能悬赏计划')">功能悬赏与定制开发</a></h3>
        <p>支持悬赏或按里程碑定制 AI 购物 Agent、新电商平台适配器、行业 UniApp 模板等交付需求，全程 Issue 透明验收。</p>
      </div>
      <a class="cps-case-link" :href="withBase('/community/sponsor-and-ads.html#功能悬赏计划')">发起或认领悬赏 →</a>
    </div>
  </div>
</div>
