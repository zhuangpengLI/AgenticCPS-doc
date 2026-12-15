---
title: 在线演示与产品实拍画廊
description: 访问 AgenticCPS 管理后台和移动端 H5 演示环境，查看工具箱、选品、活动、AI 导购和会员工作台的真实截图。
---

<script setup>
import { SITE_META } from '../.vitepress/site-meta'
</script>

# 在线演示与产品实拍画廊 {#🖥️-在线演示与产品实拍画廊}

先从后台挑选一款商品，再用手机查看会员查券和返利入口。演示期间可用的功能与数据取决于当前环境和授权。

---

## 一、官方在线演示入口

<div class="cps-demo-actions">
  <a class="cps-btn-pill primary" :href="SITE_META.demo.adminUrl" target="_blank" rel="noopener noreferrer">体验管理后台 ↗</a>
  <a class="cps-btn-pill secondary" :href="SITE_META.demo.h5Url" target="_blank" rel="noopener noreferrer">体验移动端 H5 ↗</a>
</div>

- **管理后台会先进入登录页**，有演示账号时登录后先看[商品广场与返利工具箱](/features/goods-and-toolbox)，再打开活动中心和 AI 选品工作台。
- **移动端 H5 首页**可直接打开。查券、返利工作台和会员商城的部分操作可能需要登录。演示无需实际下单或提现。

::: warning 沙箱演示环境说明
演示环境使用公开测试数据，系统会定期清理和重置；**切勿在演示环境录入任何真实生产平台的 `AppSecret`、大模型 API Key 或个人敏感隐私信息**。
:::

---

## 二、PC 管理后台实拍画廊

<div class="cps-shot-grid">
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-home-dashboard.png" alt="经营数据看板" loading="lazy" />
    <div class="cps-shot-caption"><strong>经营总览看板</strong><span>多维订单与返利统计</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-platform-config.png" alt="平台配置中心" loading="lazy" />
    <div class="cps-shot-caption"><strong>平台配置中心</strong><span>五步向导 &amp; 连接自检</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-rebate-toolbox.png" alt="返利工具箱" loading="lazy" />
    <div class="cps-shot-caption"><strong>返利工具箱</strong><span>万能解析 &amp; 混合批量转链</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-selection-square.png" alt="返利商品广场" loading="lazy" />
    <div class="cps-shot-caption"><strong>返利商品广场</strong><span>热搜 / 联想 / 全网选品</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-activity-center.png" alt="活动中心" loading="lazy" />
    <div class="cps-shot-caption"><strong>CPS 活动中心</strong><span>官方与聚合会场一键同步</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-selection-library.png" alt="选品主题库" loading="lazy" />
    <div class="cps-shot-caption"><strong>选品主题库</strong><span>主题规则 &amp; 商品快照</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-ai-selection.png" alt="AI 选品工作台" loading="lazy" />
    <div class="cps-shot-caption"><strong>AI 选品工作台</strong><span>多榜共振 &amp; 智能推荐</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-ai-assistant.png" alt="AI 联盟助手" loading="lazy" />
    <div class="cps-shot-caption"><strong>AI 联盟助手</strong><span>对话式导购与选品问答</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-mcp-management.png" alt="MCP 注册治理中心" loading="lazy" />
    <div class="cps-shot-caption"><strong>MCP 治理中心</strong><span>租户登记 / 风险白名单</span></div>
  </div>
  <div class="cps-shot-card">
    <img src="/img/screenshots/admin-skills-management.png" alt="AI Skills 治理" loading="lazy" />
    <div class="cps-shot-caption"><strong>AI Skills 管理</strong><span>生命周期与只读沙箱</span></div>
  </div>
</div>

---

## 三、移动端 H5（`mall-uniapp`）实拍画廊

<div class="cps-shot-grid">
  <div class="cps-shot-card mobile">
    <img src="/img/screenshots/mobile-home.png" alt="App 查券转链首页" loading="lazy" />
    <div class="cps-shot-caption"><strong>查券转链首页</strong><span>支持链接粘贴与跨平台搜索</span></div>
  </div>
  <div class="cps-shot-card mobile">
    <img src="/img/screenshots/mobile-rebate-workbench.png" alt="App 返利工作台" loading="lazy" />
    <div class="cps-shot-caption"><strong>返利工作台</strong><span>订单状态与返利资产一览</span></div>
  </div>
  <div class="cps-shot-card mobile">
    <img src="/img/screenshots/mobile-profile.png" alt="App 个人中心" loading="lazy" />
    <div class="cps-shot-caption"><strong>个人中心</strong><span>推广员分销与 AI 导购</span></div>
  </div>
</div>

[申请流量主免费试用](/community/creator-program#apply) · [查看快速部署流程](/guide/quick-start) · [比较版本权益](/pricing)
