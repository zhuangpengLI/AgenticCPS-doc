---
title: CPX OpenAPI 事件上报与签名
description: 说明 CPX 事件回传的五个服务端入口、请求头、HMAC-SHA256 签名顺序、幂等处理、参数及错误排查。提供本地演算工具。
---

# CPX OpenAPI 事件上报

适合已经与部署方约定任务和计费方式的渠道服务。先用本地示例核对签名，再在隔离的测试租户上报一条事件。上报会写入事件表，响应成功不代表已完成归因、审核或结算。

## 选择事件入口 {#events}

下列接口均为 **POST**，使用 `application/json` 和同一套服务端签名。只允许获得部署方应用授权的服务调用。专用入口在验签前覆盖 `eventType`，计算摘要时也必须使用覆盖后的值。

| 请求路径 | 用途 | 参与签名的 eventType |
| --- | --- | --- |
| `/openapi/cpx/event` | 通用事件 | 调用方明确传入，如 `CLICK` |
| `/openapi/cpx/impression` | 曝光 | `IMPRESSION` |
| `/openapi/cpx/click` | 点击 | `CLICK` |
| `/openapi/cpx/lead` | 线索 | `LEAD` |
| `/openapi/cpx/conversion` | 转化动作 | `ACTION` |

## 鉴权与签名 {#signature}

适用于 `CpsOpenApiSignatureService` 校验的 CPX 事件与[场景商品推荐](/developer/api#scene)。其他回调需按各自协议接入。

| 请求头 | 必填 | 说明 |
| --- | --- | --- |
| `tenant-id` | 按租户环境 | 框架解析的租户上下文。以下示例显式传入 |
| `X-App-Id` | 是 | 与部署方配置匹配的应用标识，单独核验 |
| `X-Tenant-Id` | 是 | 数字形式的租户编号，必须与服务端当前租户一致 |
| `X-Timestamp` | 是 | Unix 秒时间戳。配置类默认允许过去 300 秒、未来 30 秒，以部署值为准 |
| `X-Nonce` | 是 | 每次请求使用新的随机串 |
| `X-Idempotency-Key` | 否 | 建议每条业务事件一个稳定键，重试仍使用原键 |
| `X-Signature` | 是 | 对下述原文计算 HMAC-SHA256 后，将结果字节编码为标准 Base64 |

1. 服务端将请求转换成对应的 Java 请求对象，使用注入的 `ObjectMapper` 重新序列化。先对这些字节计算 SHA-256，用小写十六进制表示摘要。字段顺序、空值、日期和数字格式须与服务端一致。
2. 依次拼接大写方法、服务端接收的 URI 路径（不含域名和查询串）、时间戳、随机串、签名租户编号、幂等键、请求体摘要。字段间用单个换行符 `\n`，末尾不追加换行。未给幂等键时保留空行。
3. 应用密钥与签名原文均使用 UTF-8。在自己的服务端计算并填入签名。测试和生产凭据分开保管，不在网页、App、日志或公开工单中放置真实密钥。

## 请求参数 {#request}

| JSON 字段 | 类型 | 必填与说明 |
| --- | --- | --- |
| `taskId` | Long | 必填，与渠道约定的任务编号 |
| `platformCode` | String | 必填，任务平台编码 |
| `promotionMethod` | String | 必填，按任务选择 CPS、CPC、CPM、CPL、CPA、OCPC 或 OCPA。MIXED 仅用于混合展示 |
| `sourceEventId` | String | 必填，渠道内唯一的事件编号 |
| `eventType` | String | 通用入口建议明确指定，专用入口使用上表常量 |
| `trackingId` | String | 可选，跟踪链接对应标识 |
| `idempotencyKey` | String | 可选。请求体非空值优先，建议仅在请求头传递 |
| `memberId` | Long | 可选，只能来自可信业务系统，事件字段本身不证明归属 |
| `clientIp` / `userAgent` | String | 可选，按实际必要性和授权范围传递 |
| `eventTime` | LocalDateTime | 可选，省略时采用服务端当前时间 |
| `rawPayload` | String | 可选，已脱敏的渠道原始信息 |

## 请求与返回示例 {#example}

以下采用 `CpxTaskServiceImplTest` 中的测试任务与点击字段。要查看带有演示签名的完整命令，请打开[本地签名演算器](/features/cpx-and-growth#openapi-signer)。占位符需由测试服务替换。

```http
POST /openapi/cpx/click HTTP/1.1
Content-Type: application/json
tenant-id: 1
X-App-Id: <测试应用>
X-Tenant-Id: 1
X-Timestamp: <当前秒数>
X-Nonce: <本次随机串>
X-Idempotency-Key: tenant-1:mock:CPC:click-1
X-Signature: <测试签名>

{"taskId":10,"platformCode":"mock","promotionMethod":"CPC","eventType":"CLICK","sourceEventId":"click-1"}
```

| 响应字段 | 类型 | 说明 |
| --- | --- | --- |
| `code` / `msg` | Integer / String | [通用响应](/developer/overview#common) |
| `data.id` / `data.eventId` | Long / String | 数据记录编号与服务端生成的事件编号 |
| `data.taskId` / `data.platformCode` / `data.promotionMethod` | Long / String / String | 任务、平台与计费方式 |
| `data.eventType` / `data.sourceEventId` / `data.idempotencyKey` | String | 规范化事件类型、渠道事件编号与实际使用的幂等键 |
| `data.eventTime` / `data.validFlag` / `data.status` | 时间 / Boolean / Integer | 事件时间、有效标记与记录状态 |

**结构示例**　仅摘录上述测试字段和新建记录的默认值，未调用线上接口。

```json
{
  "code": 0,
  "msg": "",
  "data": {
    "taskId": 10,
    "platformCode": "mock",
    "promotionMethod": "CPC",
    "eventType": "CLICK",
    "sourceEventId": "click-1",
    "idempotencyKey": "tenant-1:mock:CPC:click-1",
    "validFlag": true,
    "status": 1
  }
}
```

## 幂等和排错 {#retry}

- `1100014006` 表示缺少签名头。`1100014005` 先检查时钟、租户与应用，再核对 URI、请求对象序列化和随机串是否重复。
- `400` 时先检查任务编号、平台、推广方式和来源事件编号。通用入口应给出具体事件类型。
- 超时后保留同一个业务幂等键和请求体，更新时间戳和随机串，重新签名。服务先查询已有记录，命中时返回原记录。请求体与请求头都未提供幂等键时，回退键按字面量 `tenant`、平台、推广方式和来源事件编号用冒号拼接。
- 在测试环境按顺序重试一次，核对两次响应中的 `eventId` 是否相同。并发写入、渠道事件真实性和后续结算还需独立验收。

源码依据为 `OpenApiCpxEventController`、`CpxEventCreateReqVO`、`CpxTaskServiceImpl.recordEvent`、`CpxEventDO`、`CpxPromotionMethodEnum`、`CpsOpenApiSignatureService` 和 `CpsAitokenExchangeProperties`。

[返回开发者中心](/developer/overview) · [查看 CPX 任务运营流程](/features/cpx-and-growth)
