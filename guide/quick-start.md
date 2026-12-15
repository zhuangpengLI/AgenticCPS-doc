---
title: 本地快速开始
description: 准备开发环境并运行 AgenticCPS 后台、商城和移动管理端，验证首条联盟链接和订单接入条件。
---

# 本地快速开始 {#🚀-10-分钟快速起步}

本指南面向首次本地运行 AgenticCPS 的开发者，带你从零完成环境准备、数据库初始化、后端启动、管理后台启动，并跑通第一次**授权通道查券转链**。

::: tip 不想折腾本地 Java / Node 环境？
如果只想快速体验完整服务器部署，可直接跳至 [🐳 Docker Compose 一键部署](/deploy/docker-compose)；或先访问 [🌐 在线沙箱演示](/community/showcase) 查看演示入口。
:::

---

## 1. 环境准备

| 组件 | 推荐版本 | 说明 |
| :--- | :--- | :--- |
| **JDK** | **JDK 25**（与 `backend/pom.xml` 当前 `<java.version>` 一致） | 编译运行 Spring Boot 4.1.2 后端 |
| **Maven** | 3.9+ | 后端构建与模块测试 |
| **MySQL** | 8.0+ | 默认本地库名 `cps`（编码 `utf8mb4`） |
| **Redis** | 6.0+ | 默认地址 `127.0.0.1:6379` |
| **Node.js** | `^22.22.1` 或 `>=24.11.0` | 运行 `frontend/admin-vue3`（Vite 8） |
| **pnpm** | `10.x` | 前端依赖管理 |

---

## 2. 获取源码

从 GitHub 或 Gitee 任选一个来源克隆。后续各节命令均从业务仓库根目录开始。

```bash
# GitHub
git clone https://github.com/zhuangpengLI/AgenticCPS.git

# 或国内 Gitee 镜像
git clone https://gitee.com/zhuangpengli/AgenticCPS.git

cd AgenticCPS
```

---

## 3. 初始化数据库

在 MySQL 中新建数据库（例如 `cps`，字符集 `utf8mb4`），并**按顺序**导入以下 SQL 文件：

1. `backend/sql/mysql/ruoyi-vue-pro.sql` —— 系统基础表、权限、租户及 `system_schema_version`。
2. `backend/sql/mysql/quartz.sql` —— 调度表。
3. `backend/sql/module/cps-all.sql` —— 新库专用的 CPS 全量表结构、菜单权限与初始种子数据。
4. `backend/sql/module/ai-all.sql` —— AI 模块初始化。

::: warning 老库升级注意
已有运行中的数据库升级时，请改为执行 `backend/sql/module/cps-update.sql` 末尾尚未执行的增量段，**切勿重复导入 `cps-all.sql`**。可通过 `python script/update_schema_version.py --status` 查看各模块当前 Schema 版本。
:::

---

## 4. 配置并启动后端服务

编辑 `backend/qiji-server/src/main/resources/application-local.yaml`，根据本机环境修改 MySQL 与 Redis 连接账号密码（切勿将测试密码用于生产）：

```bash
cd backend
mvn clean compile
mvn spring-boot:run -pl qiji-server -Dspring-boot.run.profiles=local
```

启动成功后，你将看到 `QijiServerApplication` 监听在 **`http://127.0.0.1:48080`**：
- 管理端 API：`/admin-api/**`
- 会员端 API：`/app-api/**`
- OpenAPI：`/openapi/**`
- MCP Server SSE 端点：`/sse`

---

## 5. 启动前端应用

### 5.1 PC 管理后台（`frontend/admin-vue3`）

```bash
cd frontend/admin-vue3
pnpm install
pnpm dev
```

打开终端提示的本地地址（默认 `http://localhost:80` 或 `5173`，`.env.local` 已配置代理 `/admin-api` 到 `48080`），登录后台即可看到 **CPS 联盟** 与 **AI 大模型** 完整菜单。

### 5.2 移动管理端（`frontend/admin-uniapp`，可选）

```bash
cd frontend/admin-uniapp
pnpm install
pnpm dev:h5
```

### 5.3 会员返利商城（`frontend/mall-uniapp`，可选）

使用 **HBuilderX** 打开 `frontend/mall-uniapp` 目录，修改接口基地址为本地后端后，点击「运行 → 运行到浏览器（H5）」即可体验会员查券转链、推广员分销与移动端 AI 导购对话页。

---

## 6. 验证首条推广链接 {#_6-5-分钟跑通首条转链-零门槛路径}

进入管理后台后，按以下 4 步即可验证真实商品搜索与转链闭环：

1. 打开菜单 **「联盟配置 → 平台配置中心」**（路由 `/cps-config/platform-onboarding`）。
2. 选择 **淘宝（`taobao`）**，在供应商步骤选择已开通转链权限的 **大淘客（`dataoke`）** 或 **好单库（`haodanku`）**，填入开放平台 `AppKey` / `AppSecret` 与授权 PID。
3. 点击 **「连接检测」** 确认返回绿色通过，点击 **「发布生效」**。
4. 进入 **「CPS 联盟 → 返利工具箱」**，粘贴支持推广的商品链接或淘口令，点击 **「查询并转链」**，即可查看解析后的券后价、预估返利与专属推广链接！

---

![平台配置中心的账号与供应商设置](/img/screenshots/admin-platform-config.png)

如果没有返回推广链接，核对账号、授权和推广位，参见[排错指南](/deploy/faq)。生成链接后继续验证[推广与查单](/guide/operations)。

## 7. 常用研发验证命令

```bash
# 后端：定向运行 CPS 核心单元测试
cd backend
mvn test -pl qiji-module-cps/qiji-module-cps-biz -am \
  -Dtest=CpsRebateTokenExchangeServiceImplTest \
  "-Dsurefire.failIfNoSpecifiedTests=false"

# 管理后台：类型检查、ESLint 与 Playwright E2E
cd ../frontend/admin-vue3
pnpm ts:check
pnpm lint:eslint
pnpm e2e
```
