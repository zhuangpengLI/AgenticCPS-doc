---
title: 帮助文档与使用指南
description: 从体验和部署到查券转链、订单核对与接口接入，按角色和任务找到 AgenticCPS 的操作指南、常见问题与更新日志。
---

<script setup>
import { sections, pageUrl } from '../.vitepress/navigation'
</script>

# 文档中心

先看[产品实拍](/community/showcase)，再按[首次推广指南](/guide/operations)操作。自建服务请看 [Docker 部署](/deploy/docker-compose)。

## 按任务查找

| 我想做什么 | 从这里开始 | 验证结果 |
| --- | --- | --- |
| 建立淘宝客系统或京东客系统 | [比较通道](/platforms/overview#platform-matrix) | [检查账号与推广位](/platforms/onboarding-center) |
| 运营返利社群 | [筛选商品](/features/activity-and-selection) | [生成链接](/features/goods-and-toolbox) |
| 排查会员未收到返利 | [核对订单归属](/features/order-and-funds-safety) | [试算分账](/features/distributor-and-rebate#rebate-sim) |
| 接入智能导购 | [开发者中心](/developer/overview) | [查看 MCP 工具](/ai/mcp-server#mcp-explorer) |

## 全部指南

<div class="guide-map">
  <section v-for="group in sections" :key="group.text">
    <strong>{{group.text}}</strong>
    <a v-for="p in group.items" :key="p.link" :href="pageUrl(p.link)">{{p.text}}</a>
  </section>
</div>
