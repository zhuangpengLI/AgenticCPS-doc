---
title: 生产环境配置与上线检查
description: 配置服务代理、数据备份和订单任务，按租户核对上线条件与资产操作边界。
---

# 生产环境配置与上线检查 {#🏢-生产环境高可用与安全配置}

从本地测试迈向正式对外运营时，请务必按本清单完成网络隔离、HTTPS 域名配置、定时任务巡检、向量库选型与资金数据备份。

---

## 一、推荐服务器规格选型

| 运营阶段 | 日均查券/转链请求 | 推荐服务器配置 | 部署形态 |
| :--- | :--- | :--- | :--- |
| **一人公司冷启动** | < 1 万次/天 | 2 核 CPU / 4GB 内存 / 40GB SSD | 单机 Docker Compose（全套服务一体化） |
| **稳定社群运营** | 1 万 ~ 10 万次/天 | 4 核 CPU / 8GB 内存 / 100GB SSD | 单机或独立云 MySQL + Redis + Docker 应用 |
| **多租户 / 高并发团队** | > 10 万次/天 | 2 台 8 核 16GB 应用节点 + 云数据库 | Nginx/SLB 负载均衡 + 多实例 `qiji-server` + 独立 Redis/MySQL/Qdrant |

---

## 二、网络隔离与 HTTPS 反向代理

1. **收敛公网暴露端口**：生产服务器安全组/防火墙应**仅开放 `80` / `443`**，切勿将 MySQL `3306`、Redis `6379` 与后端直连端口 `48080` 直接暴露在公网。
2. **Nginx HTTPS 与 SSE 流式代理配置**：由于 AI 对话流式输出与 MCP Server (`/sse`) 依赖 Server-Sent Events，Nginx 反向代理**必须关闭缓冲并调大超时**：

```nginx
server {
    listen 443 ssl http2;
    server_name cps.example.com;

    ssl_certificate     /etc/nginx/certs/fullchain.pem;
    ssl_certificate_key /etc/nginx/certs/privkey.pem;

    # 管理后台静态资源
    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # AI 对话 SSE 与 MCP Server SSE 端点（关闭 proxy_buffering）
    location ~ ^/(admin-api/ai/|app-api/ai/|sse|mcp/) {
        proxy_pass http://127.0.0.1:48080;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        proxy_buffering off;
        proxy_cache off;
        proxy_read_timeout 600s;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

::: danger MCP 端点公网访问保护
如果对外暴露 `/sse` 给远程 Agent，务必通过内网 VPN、反向代理 Basic/Bearer 鉴权或 IP 白名单保护，避免未授权客户端扫描调用。
:::

---

## 三、数据库、定时任务与加密安全清单

- **备份与升级**：每日定时全量备份 MySQL（重点保障 `cps_rebate_asset_ledger`、`cps_order`、`cps_rebate_account` 等资金与订单表）；结构升级严格执行 `*-update.sql` 增量块并核对 `system_schema_version`。
- **订单自动化**：检查应用内调度器 `CpsOrderAutomationJob`、租户同步策略和查单授权，核对最近窗口及真实明细，见[订单核查](/features/order-and-funds-safety)。
- **其他任务**：在定时任务管理中按实际启用的模块核对以下处理记录。
  - 已收货/已结算订单返利入账任务
  - 过期冻结自动解冻与 Token 兑换 `PROCESSING` 超时状态对账任务
- **敏感密钥保护**：确认生产环境已替换所有加密 Salt/Key 与 `docker.env` 密码；严禁把真实平台 `AppSecret`、大模型 API Key 提交到 Git 仓库。
- **向量库演进**：RAG 知识库在本地测试可使用 `SimpleVectorStore`，生产环境建议切换为 `RedisVectorStore`、`QdrantVectorStore` 或 `MilvusVectorStore` 以获得持久化与高并发召回性能。

## 上线前验收

1. 从外部访问域名，核对管理后台、商城首页和各自 API 的代理路径。长连接异常时检查超时与缓冲配置。
2. 用测试租户验证[首次推广](/guide/operations)，分别保留转链、订单与归因结果。未取得有效联盟订单时，记录为待验证。
3. 复核[对话工具权限](/ai/security-boundaries)，从 AI 角色与可调用工具中排除资产写入。
