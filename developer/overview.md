---
title: 开发者中心与接入指南
description: 在自有环境接入 AgenticCPS。区分用户端商品搜索、会员转链、后台订单查询、签名 OpenAPI 和 MCP 电商工具，了解公共参数、权限与错误码。
---

# 开发者中心

如果你要在自有商城显示优惠商品，先跑通一次搜索。如果合作渠道要把点击反馈给你，直接看 CPX 事件上报。两种调用使用不同的身份和权限。

## 按任务选择接口

| 任务 | 调用方与边界 | 入口 |
| --- | --- | --- |
| 搜索商品、生成推广链接、查看自己的订单 | 自有商城或 H5，使用用户端接口。转链与查单需会员登录 | [用户端 API](/developer/api#search) |
| 在后台定位订单归因问题 | 内部管理系统，需管理员令牌与查询权限 | [管理端订单](/developer/api#admin-orders) |
| 按设备或业务场景推荐商品 | 已获授权的服务端，需签名，可能生成推广链接 | [场景推荐](/developer/api#scene) |
| 回传曝光、点击、线索或动作 | 已获授权的服务端，需签名 | [CPX OpenAPI](/developer/cpx) |
| 给导购助手增加商品比价能力 | 受控的 Agent 客户端，按角色限制工具 | [MCP Server](/ai/mcp-server#mcp-explorer) |

`/app-api` 和 `/admin-api` 是自有产品的前后端接口。只有经部署方授权的服务才能使用本页列出的 OpenAPI。站点不签发通用联盟密钥，也不提供共享数据接口。

## 快速接入 {#start}

1. [部署测试环境](/guide/quick-start)，向管理员确认服务根地址、租户编号。在[平台配置中心](/platforms/onboarding-center)启用至少一个有搜索权限的渠道。
2. 用自己的测试租户编号替换示例中的 `1`。以下请求使用默认本机端口，搜索“电饭煲”。

```bash
curl -G 'http://127.0.0.1:48080/app-api/cps/goods/search' \
  -H 'tenant-id: 1' --data-urlencode 'keyword=电饭煲' --data 'pageSize=5'
```

3. 检查 `code`，再读 `data.list`。聚合搜索返回的 `total` 是本次列表长度。结果为空时，指定已开通的 `platformCode` 重试并检查供应商授权。
4. 登录测试会员，在[转链请求](/developer/api#link)中沿用返回的平台、商品标识和供应商。验证终端能正确打开推广素材，再分别检查[订单同步与归因](/features/order-and-funds-safety)。转链成功只能证明生成了素材。

## 公共参数与响应 {#common}

| 字段 | 位置 | 用法 |
| --- | --- | --- |
| `tenant-id` | Header | 开启多租户时传入当前租户编号。签名服务还会校验 `X-Tenant-Id` 与租户上下文一致 |
| `Authorization` | Header | 需登录的端点使用 `Bearer <令牌>`，区分会员与后台管理员 |
| `Content-Type` | Header | 本组 POST 接口使用 `application/json` |
| 业务参数 | Query 或 JSON | GET 使用查询串，POST 使用 JSON 对象。服务间鉴权见[签名字段](/developer/cpx#signature) |
| `code` / `msg` / `data` | 响应 | `CommonResult` 中的业务码、消息和数据。成功时 `code=0`、`msg=""`，个别接口允许空数据 |

订单 ID 等长整型可能按字符串序列化，请原样保存。处理响应时先检查 HTTP 状态，再判断 JSON 里的业务码。MCP 使用独立的协议与工具结果格式。

## 错误码速查 {#errors}

| 业务码 | 含义 | 排查方向 |
| --- | --- | --- |
| `400` | 请求参数不正确 | 检查必填项、页码和 JSON 字段类型 |
| `401` | 账号未登录 | 重新登录对应端，确保使用正确的用户类型 |
| `403` | 没有该操作权限 | 请管理员核对角色与操作权限 |
| `1100014005` | 开放接口签名无效 | 逐项核对应用、时钟、租户、随机串及服务端序列化后的签名原文 |
| `1100014006` | 缺少开放接口请求头 | 根据 `msg` 补齐缺少的签名头 |

## 版本与核对记录 {#changes}

- **2026-12-15 文档核对** · 按业务仓库工作区（基线 `17f61b6f`）区分三类 HTTP 入口，补充场景推荐、CPX 事件签名和 MCP 工具风险说明。示例用于说明字段，未对线上环境发起请求。
- 在 `backend/qiji-framework` 检查 `WebProperties`、`WebFrameworkUtils`、`CommonResult` 和 `GlobalErrorCodeConstants`。业务控制器位于 `backend/qiji-module-cps/qiji-module-cps-biz/src/main/java/com/qiji/cps/module/cps/controller`，业务错误码见 `qiji-module-cps-api` 中的 `CpsErrorCodeConstants`。
- 版本升级时以部署分支的控制器、请求对象与网关配置为准。[查看产品更新日志](/guide/whats-new) · [浏览业务源码](https://github.com/zhuangpengLI/AgenticCPS)
