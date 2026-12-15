---
title: 认识 AgenticCPS
description: 了解开源返利系统的适用人群、推广流程和能力边界，从小规模试用到私有化返利平台。
---

# 认识 AgenticCPS {#📌-项目简介与痛点破局}

## 什么是 AgenticCPS？

**AgenticCPS** 是一款面向**一人公司、独立开发者与中小运营团队**打造的开源 **AI 原生 CPS 联盟返利与智能导购平台**。

运营者在后台筛选商品、生成推广链接。会员通过链接在电商平台下单，系统拉取联盟订单、核对会员归属，再根据结算与售后情况计算返利。可独立部署会员商城，也可通过[授权接口与 MCP](/developer/overview)接入已有服务。

<div class="cps-arch-figure">
  <img src="/img/arch/system-architecture.svg" alt="AgenticCPS 全景技术架构" />
  <p>图 1：AgenticCPS 三端一体、双通道联盟适配与 Spring AI 2.0 能力底座全景</p>
</div>

---

## ⚡ 破解传统 CPS 返利与 AI 导购四大痛点

| 传统痛点 | 现场真实困境 | AgenticCPS 破局设计 |
| :--- | :--- | :--- |
| **1. 接入条件不同** | 有商品权限，却无法转链或查单。 | [按能力选通道](/platforms/overview)，分别验证搜索、转链和查单。 |
| **2. 运营链路割裂、人工效率低** | 查券、比价、整理活动会场、写带货文案、盯返利结算分散在多个后台与表格，一人团队根本忙不过来。 | **运营配置优先 + AI 提效**：内置返利工具箱（混合批量转链）、活动中心、AI 选品工作台、自有短链与 **CPS → AI 写作草稿直达（`ai-handoff`）**。 |
| **3. 返利难以核对** | 用户发来截图，却找不到对应的联盟订单。 | [逐项核对归因与台账](/features/order-and-funds-safety)，证据不足时保留记录，交由运营复核。 |
| **4. 导购助手权限难划分** | 希望助手查券，但不能让它动用余额。 | [按风险选择 MCP 工具](/ai/security-boundaries)，对话端排除资产写入。 |

---

## 🎯 核心定位与生态边界

AgenticCPS 在 Agentic 生态中保持清晰、克制的系统边界，绝不堆砌成难以维护的巨无霸单体：

| 系统 | 负责什么 | 明确不负责什么 |
| :--- | :--- | :--- |
| **AgenticCPS（本项目）** | CPS 平台适配、活动与选品、商品搜索比价、转链、订单同步、返利结算/冻结/扣减、推广分销与 25 个 CPS/CPX MCP Tools | 大模型路由网关、Token 主账本、IoT 设备接入与告警规则 |
| **AgenticTokenHub** | 多模型网关、Token 钱包与套餐计费、API Key 配额、返利兑换 Token 入账与 AI 用量核算 | CPS 订单同步、商品推荐与联盟返利结算 |
| **AgenticAIoT** | 设备接入、时序指标、告警规则、AI 运维分析，以及按运维场景触发采购推荐任务 | Token 主账本、CPS 返利账户与电商平台适配 |

对接 AgenticTokenHub 后，可在专用页面确认可用返利兑换 AI Token。先核实双方授权和对账条件，见[生态接入方案](/cases/agentic-ecosystem)。

---

## 🧭 下一步阅读建议

- 想了解前后端技术栈与 Maven 模块划分？继续阅读 [🏗️ 系统架构与模块地图](/guide/architecture)
- 想自行部署？查看[本地快速开始](/guide/quick-start) 或 [Docker Compose 部署](/deploy/docker-compose)
- 想评估账号要求？打开 [🗺️ 8 平台 × 5 供应商选型矩阵](/platforms/overview)
