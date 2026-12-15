---
title: 常见问题与排错
description: 按症状排查部署启动、联盟授权、转链、订单归属与 MCP 接入问题。
---

# 常见问题与排错 {#❓-常见排错指南-faq}

汇总新手部署、平台转链、订单归因与 MCP 接入过程中最常见的典型问题与排查路径。

---

## 一、部署与启动类问题

### Q1：后端 `mvn clean compile` 报错提示 Java 版本不匹配
- **原因**：当前主线 `backend/pom.xml` 已升级至 **Java 25** + **Spring Boot 4.1.2**。
- **解决**：检查 `java -version` 与 `mvn -v` 指向的 JDK 是否为 25；在 IDEA 中确认 Project SDK 与 Maven Runner JRE 均已切换至 JDK 25。

### Q2：Docker 启动后端报错 MySQL / Redis 鉴权失败
- **原因**：首次初始化 MySQL 数据卷后再次修改了 `docker.env` 里的密码，旧数据卷不会重新执行密码初始化。
- **解决**：先核对数据卷、数据库账户与当前环境配置。保留已有数据和备份，按运维变更流程同步配置，再检查后端连接日志。

### Q3：AI 对话或 MCP `/sse` 连接在 60 秒后自动断开或输出卡顿
- **原因**：前端反向代理 Nginx 默认开启了 `proxy_buffering on` 且 `proxy_read_timeout 60s`。
- **解决**：参考 [生产环境 Nginx SSE 配置](/deploy/production)，对 SSE 路径设置 `proxy_buffering off;`、`proxy_cache off;` 和 `proxy_read_timeout 600s;`。

---

## 二、平台转链与订单归因类问题

### Q4：配置完供应商后转链失败，提示 `VENDOR_CAPABILITY_NOT_READY` 或 `CAPABILITY_UNSUPPORTED`
- **原因**：
  1. 选用的官方供应商仅有连接测试骨架，尚未补全目标业务能力；
  2. 例如滴滴联盟（`didi`）本身不支持通用商品关键词搜索，直接指定滴滴搜索会返回结构化 `CAPABILITY_UNSUPPORTED`。
- **解决**：在「平台配置中心」核对供应商能力矩阵，先执行「连接检测」再发布；滴滴请走活动推广与转链流程，通用商品搜索使用淘宝/京东/拼多多/唯品会/抖音通道。

### Q5：用户通过我生成的链接下单了，为什么没有自动发放返利？
- **排查清单（按顺序检查）**：
  1. **归因参数缺失**：核对订单是否带有可信的 `relationId`、`specialId`、`externalId` 或专属 PID（淘宝大淘客场景务必确认 `orderScene=2` 对应渠道 PID + `relationId`，`orderScene=3` 对应会员 PID + `specialId`）。
  2. **未验证映射保护**：系统安全基线规定，缺少有效归因映射的订单仅落库进入对账/人工申领队列，**不会自动变更会员返利资产**，会员可在移动端提交订单号申领审核。
  3. **订单状态尚未结算**：返利只有流转至 `settled → credited` 后才会进入 `AVAILABLE` 可用状态；退款/维权订单将触发失效或欠款扣回逻辑。

### Q6：好单库淘宝会场或闪购活动转链失败怎么办？
- **排查要点**：
  - 好单库淘宝会场要求官方支持的 `relation_id + 渠道专属 PID`，且需在供应商认证令牌或扩展配置中提供授权淘宝账号名 `tb_name`；
  - 切勿向好单库淘宝会场强传其接口不支持的 `special_id`。

---

## 三、AI 与 MCP 接入类问题

### Q7：外部 Agent 调用 `cps_query_orders` 或 `cps_get_rebate_balance` 被拒绝，提示 `UNTRUSTED_IDENTITY`
- **原因**：调用方在工具入参 JSON 中试图直接传入 `memberId` / `userId` / `tenantId` / `allowMutation`。
- **解决**：AgenticCPS 严禁信任模型传入的身份参数，身份上下文必须由服务端登录 JWT 或经签名验真的信封注入 `ToolContext`。详见 [AI 安全边界与风控红线](/ai/security-boundaries)。

### Q8：为什么在 AI 聊天角色里绑定不了 `cps_create_token_exchange`？
- **处理原则**：此工具登记为资产写入，源码仍有提交路径。务必从对话角色和可发现的工具中排除，兑换由用户在专用页面确认。见[部署核对清单](/ai/security-boundaries)。

### Q9：Windows 下编辑或导入 SQL / Markdown 出现中文乱码
- **原因**：Windows PowerShell 5.1 的默认 `Get-Content` / `Set-Content` 在未指定 UTF-8 时容易破坏中文编码。
- **解决**：统一使用 UTF-8 编辑器（VS Code / IDEA）或 `encoding='utf-8'` 的 Python 脚本处理文本，导入 MySQL 时确认连接参数包含 `characterEncoding=utf8mb4`。
