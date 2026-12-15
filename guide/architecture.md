---
title: 系统架构与模块地图
description: 了解 Java 后端、管理与会员前端、CPS 适配器和 MCP 的调用关系，按模块定位业务实现。
---

# 系统架构与模块地图 {#🏗️-系统架构与模块地图}

本文基于仓库最新源码结构（`backend/pom.xml`、`frontend/admin-vue3/package.json` 与 `docs/project-map.md`）整理，帮助你快速建立全局代码与接口心智模型。

---

## 一、核心技术栈基线

| 层级 | 核心技术与当前版本 | 说明 |
| :--- | :--- | :--- |
| **后端运行时** | **Java 25** + **Spring Boot 4.1.2** + **Spring AI 2.0.1** | 基于 `qiji-*` 模块化架构，本地默认端口 `48080` |
| **数据与中间件** | MyBatis Plus `3.5.18.1` + MySQL 8 + Redis / Redisson `4.8.0` + Quartz | 多租户隔离、定时任务与分布式锁 |
| **向量与 AI 检索** | Simple / Redis / Qdrant / Milvus VectorStore | 支撑 RAG 知识库与分段检索 |
| **管理后台前端** | **Vue 3.5.41** + **Vite 8.2.1** + **Element Plus 2.14.4** + **TypeScript 6.0.3** + Pinia `4.0.2` | 位于 `frontend/admin-vue3`，Node `^22.22.1 \|\| >=24.11.0`，pnpm `10+` |
| **移动管理端** | **UniApp 3 / unibest** | 位于 `frontend/admin-uniapp`，用于移动端快捷运营 |
| **会员返利商城端** | **UniApp / Vue 3.5** | 位于 `frontend/mall-uniapp`，覆盖查券转链、分销团队与 AI 导购对话页 |

---

## 二、仓库目录与 Maven 模块全景

```text
AgenticCPS/
├── frontend/
│   ├── admin-vue3/               # PC 管理后台（运营配置、工具箱、选品库、AI 能力中心）
│   ├── admin-uniapp/             # 移动管理端
│   └── mall-uniapp/              # 会员端 H5/小程序（搜券比价、推广员中心、AI 导购）
├── backend/
│   ├── qiji-server/              # Spring Boot 可执行入口（QijiServerApplication，端口 48080）
│   ├── qiji-dependencies/        # 统一依赖版本 BOM
│   ├── qiji-framework/           # Web/Security/MyBatis/Redis/Tenant/Job/MQ 基础 Starter
│   ├── qiji-module-cps/          # ★ CPS 联盟返利核心模块
│   │   ├── qiji-module-cps-api         # 枚举、错误码、跨模块 DTO 契约
│   │   ├── qiji-module-cps-sdk-dunion  # 仓内加固滴滴联盟 DUnion Java SDK
│   │   └── qiji-module-cps-biz         # Controller / Service / Client / Job / MCP Tools
│   ├── qiji-module-ai/           # ★ Spring AI 2.0 能力中心、Skill、MCP 治理、RAG、工作流、多模态
│   ├── qiji-module-{system,infra,member,pay,mall,mp,report}/  # 权限、租户、会员、支付与商城支撑
│   ├── sql/
│   │   ├── mysql/ruoyi-vue-pro.sql     # 系统基础表与 system_schema_version
│   │   └── module/cps-all.sql          # 新库 CPS 全量表与菜单种子（增量放 cps-update.sql）
│   └── script/docker/            # Docker Compose 离线归集打包与一键部署套件
└── docs/                         # 仓内深度技术方案、平台接入与研发规范文档
```

---

## 三、API 路由前缀与协议入口

| 入口前缀 / 协议 | 对应包路径 / 组件 | 面向调用方与安全策略 |
| :--- | :--- | :--- |
| `/admin-api/**` | `controller/admin` | 管理后台运营与系统管理员，受 RBAC 权限与多租户拦截器保护 |
| `/app-api/**` | `controller/app` | 会员商城与移动端，**严禁信任请求体 `memberId`/`userId`**，强制从服务端登录上下文获取 |
| `/openapi/**` | `controller/openapi` | 服务端对接，按接口鉴权，见 [CPX 签名与可选幂等头](/developer/cpx#signature) |
| `/sse` & `/mcp/message` | `spring-ai-starter-mcp-server-webmvc` | Spring AI 同步 MCP Server（服务名 `cps-mcp-server`），登记 25 项工具，运行时按授权开放，AI 对话排除资产写入 |

---

## 四、CPS 核心业务模块分层（`qiji-module-cps-biz`）

| 包名 | 核心职责 |
| :--- | :--- |
| `client` | 双层适配核心：`CpsPlatformClient`（8 平台适配器）、`CpsPlatformClientFactory`、`CpsApiVendorClient`（官方直连与大淘客/好单库/订单侠/聚推客/穿山甲客户端） |
| `controller/admin` | 平台配置中心、商品广场、返利工具箱、活动中心、选品库、推广位、订单、返利配置、冻结/提现/风控、CPX 任务与看板 |
| `controller/app` | 会员搜券比价、链接解析与转链、活动推广、我的订单与订单号申领、返利账户查询、返利兑换 Token |
| `service` | 核心业务编排：商品与转链、活动同步、选品与 AI 推荐、并发订单同步、归因审计、`CpsRebateAssetService` 统一台账、推广员分账与兑换 Saga |
| `job` | 应用内定时调度与 Quartz 任务：多供应商增量订单同步、返利结算入账、过期冻结自动解冻、数据统计聚合 |
| `mcp/tool` | 25 个带风险等级登记（`CpsMcpToolRiskRegistry`）与可信上下文校验的 MCP Tools |

---

## 五、关键数据原则与数据库约定

- **金额存储**：所有佣金、返利、冻结与提现金额统一以 **分（整数）** 存储，杜绝浮点精度误差。
- **时区与软删**：全库时间统一使用 `Asia/Shanghai` 时区；逻辑删除统一使用 `deleted` 字段；多租户隔离统一使用 `tenant_id`。
- **脚本版本治理**：每个模块严格维护 `<module>-all.sql`（新库初始化）与 `<module>-update.sql`（老库增量升级，末尾追加并标注修改时间），结构版本通过 `system_schema_version` 与 `script/update_schema_version.py` 统一追踪。
- **敏感凭证保护**：供应商 `appSecret`、`authToken` 等敏感字段通过 `EncryptTypeHandler` 加密落库，API 密钥展示自动中间脱敏且绝不打印至明文日志。
