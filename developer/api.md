---
title: 商品、转链、订单与场景推荐 API
description: 根据 AgenticCPS 控制器与请求对象整理商品、推广链接和订单接口，列出权限、参数、返回字段与示例，区分会员、后台和服务间入口。
---

# 商品、转链与订单 API

先阅读[公共参数与错误码](/developer/overview#common)。以下路径均相对自己的后端服务，示例采用测试租户。JSON 是根据控制器和返回对象整理的结构示例，省略部分字段，未使用线上会员或订单数据。

## 搜索商品 · 用户端 {#search}

**GET** `/app-api/cps/goods/search` · 允许访客搜索，渠道必须已配置。适合在商城按关键词查找优惠商品。

| 查询参数 | 类型 | 必填与说明 |
| --- | --- | --- |
| `keyword` | String | 必填，非空白 |
| `platformCode` | String | 可选，如 `taobao`。省略时聚合搜索 |
| `pageNo` / `pageSize` | Integer | 默认第 1 页，每页 20 条 |
| `priceLowerLimit` / `priceUpperLimit` | Decimal | 可选，券后价下限和上限，单位元 |
| `sortType` | Integer | 默认 0 综合，1 销量，2 价格升序，3 价格降序，4 佣金比例 |
| `hasCoupon` | Integer | 可选，1 仅有券，0 全部 |

```http
GET /app-api/cps/goods/search?keyword=USB&platformCode=jd&pageNo=1&pageSize=5 HTTP/1.1
tenant-id: 1
```

| data 字段 | 类型 | 说明 |
| --- | --- | --- |
| `list` | Array | 商品列表，元素包含 `title`、`mainPic`、`goodsId`、`goodsSign`、`platformCode`、`vendorCode` 等 |
| `list[].actualPrice` / `couponPrice` / `estimateRebateAmount` | Decimal | 券后价、券额、预估返利，单位元，按渠道返回 |
| `total` | Long | 单平台可能为 -1，聚合时为本次列表长度 |
| `pageNo` / `pageSize` / `nextPageId` | Integer / Integer / String | 单平台可能返回的分页信息，当前请求对象没有游标参数 |

```json
{"code":0,"msg":"","data":{"list":[],"total":0,"pageNo":1,"pageSize":5}}
```

**排查**　缺少关键词会导致参数校验失败。渠道支持的筛选和排序可能不同，空列表时先移除价格及优惠券过滤。

## 生成推广链接 · 用户端 {#link}

**POST** `/app-api/cps/goods/link` · 会员登录后生成推广素材，可能写入转链记录。服务端从会员上下文取身份。

| JSON 字段 | 类型 | 必填与说明 |
| --- | --- | --- |
| `platformCode` | String | 必填，沿用搜索结果 |
| `goodsId` / `goodsSign` | String | 至少一个非空。淘宝、京东使用商品 ID，拼多多保留原始 goodsSign |
| `vendorCode` | String | 可选，建议沿用搜索供应商 |
| `adzoneId` | String | 可选，省略时由系统解析推广位 |
| `originalContent` | String | 可选，原始链接或口令，不能替代商品标识 |
| `enrichDetail` | Boolean | 默认补充详情，已有标题和主图可传 false |

```http
POST /app-api/cps/goods/link HTTP/1.1
tenant-id: 1
Authorization: Bearer <会员令牌>
Content-Type: application/json

{"platformCode":"jd","goodsId":"<搜索返回的商品ID>","enrichDetail":false}
```

| data 字段 | 类型 | 说明 |
| --- | --- | --- |
| `platformCode` / `vendorCode` / `goodsId` / `goodsSign` | String | 平台、实际供应商与商品标识 |
| `promotionUrl` / `mobileUrl` / `shortUrl` / `longUrl` | String | 推荐链接及渠道返回的其他链接 |
| `jumpStrategy` / `appScheme` / `miniAppId` / `miniPath` | String | 跳转策略及可用的客户端或小程序信息 |
| `commandLabel` / `command` / `tpwd` | String | 口令名称、平台口令、淘口令 |
| `actualPrice` / `estimateRebateAmount` | Decimal | 可选，券后价及预估返利，单位元 |

**空素材示例**　控制器未拿到推广素材时可以返回以下结果。前端应提示重选商品或检查渠道权限，不能直接展示“转链成功”。

```json
{"code":0,"msg":"","data":null}
```

**排查**　`401` 先检查会员登录态。商品可搜但不能转链时，核对商品标识、推广位及该渠道的转链授权。

## 我的订单 · 用户端 {#orders}

**GET** `/app-api/cps/order/page` · 需会员登录。仅查询当前会员订单，不会触发上游同步。

| 查询参数 | 类型 | 必填与说明 |
| --- | --- | --- |
| `pageNo` / `pageSize` | Integer | 默认 1 / 10，每页最多 200 条 |
| `platformCode` / `orderStatus` | String | 可选，平台与订单状态，如 `taobao`、`settled` |

```http
GET /app-api/cps/order/page?pageNo=1&pageSize=10 HTTP/1.1
tenant-id: 1
Authorization: Bearer <会员令牌>
```

| data 字段 | 类型 | 说明 |
| --- | --- | --- |
| `total` / `list` | Long / Array | 记录总数和本页订单 |
| `list[].id` / `platformOrderId` / `itemTitle` | Long / String / String | 系统订单 ID、平台订单号、商品标题 |
| `list[].orderStatus` / `rebateFreezeStatus` | String | 订单状态与返利冻结状态 |
| `list[].estimateRebate` / `realRebate` | Decimal | 预估与实际返利，单位元 |
| `list[].syncTime` / `settleTime` / `rebateTime` / `refundTime` | 时间 | 同步、结算、入账与退款时间，可为空 |

```json
{"code":0,"msg":"","data":{"list":[],"total":0}}
```

**排查**　空页先检查登录会员和筛选条件，再由有权限的管理员核对同步时间及归因结果。预估返利不能当作可提现余额。

## 运营订单分页 · 内部管理端 {#admin-orders}

**GET** `/admin-api/cps/order/page` · 仅供后台定位订单，要求管理员登录并具备 `cps:order:query` 权限。禁止向第三方分发后台令牌。

| 查询参数 | 类型 | 必填与说明 |
| --- | --- | --- |
| `pageNo` / `pageSize` | Integer | 默认 1 / 10，每页最多 200 条 |
| `memberId` / `memberName` | Long / String | 可选，会员编号或会员名模糊匹配 |
| `platformCode` / `platformOrderId` / `orderStatus` | String | 可选，平台、平台订单号、订单状态 |
| `attributionStatus` | String | 可选，`ATTRIBUTED` 已归因，`UNATTRIBUTED` 未归因 |
| `itemTitle` / `createTime` | String / 时间数组 | 可选，商品标题、创建时间范围 |

```http
GET /admin-api/cps/order/page?attributionStatus=UNATTRIBUTED&pageNo=1 HTTP/1.1
tenant-id: 1
Authorization: Bearer <管理员令牌>
```

| data 字段 | 类型 | 说明 |
| --- | --- | --- |
| `total` / `list` | Long / Array | 记录总数与当前页 |
| `list[].platformOrderId` / `orderStatus` | String | 平台订单号和订单状态 |
| `list[].memberId` / `attributionSource` | Long / String | 关联会员与归因来源，可为空 |

```json
{"code":0,"msg":"","data":{"list":[],"total":0}}
```

**排查**　`403` 请管理员复核查询权限。查看权限不包含修改归因或执行同步的权限。

## 场景商品推荐 · 签名 OpenAPI {#scene}

**POST** `/openapi/cps/recommend/by-scene` · 供已授权的业务服务按场景推荐商品，采用[服务端签名](/developer/cpx#signature)。该服务会尝试生成推广链接，调用方须在服务端确认租户及用户归属。

| JSON 字段 | 类型 | 必填与说明 |
| --- | --- | --- |
| `tenantId` / `userId` | String / Long | 必填，租户编号、可信用户编号 |
| `sceneCode` / `keywords` | String / String[] | 必填，场景编码与非空关键词数组 |
| `deviceType` / `problemDescription` | String | 可选，设备和问题描述 |
| `budgetMin` / `budgetMax` | Decimal | 可选，券后价范围，单位元 |
| `platforms` / `sortBy` | String[] / String | 可选，平台列表与排序，如 `low_price` 或 `high_rebate` |
| `rebateOwnerType` | String | 可选，响应默认 `ENTERPRISE` |

```http
POST /openapi/cps/recommend/by-scene HTTP/1.1
Content-Type: application/json
tenant-id: 1
X-App-Id: <已授权应用>
X-Tenant-Id: 1
X-Timestamp: <当前秒数>
X-Nonce: <本次随机串>
X-Signature: <服务端计算结果>

{"tenantId":"1","userId":1,"sceneCode":"kitchen","keywords":["电饭煲"],"budgetMax":200}
```

| data 字段 | 类型 | 说明 |
| --- | --- | --- |
| `sceneCode` / `rebateOwnerType` | String | 场景与返利归属类型 |
| `recommendations` | Array | 最多 10 条。每项含平台 `platform`、商品标识 `goodsId` / `goodsSign`、标题 `title`、主图 `mainPic` |
| `recommendations[].price` / `commissionRate` / `estimatedRebate` | Decimal | 券后价、佣金比例及估算值，后者来自佣金字段，不代表实际到账 |
| `recommendations[].reason` / `promotionUrl` | String | 推荐理由及可选推广链接 |

```json
{"code":0,"msg":"","data":{"sceneCode":"kitchen","rebateOwnerType":"ENTERPRISE","recommendations":[]}}
```

**排查**　先区分签名错误与空推荐。预算筛选会剔除缺少券后价的候选项。

## 源码对照

| 入口 | 控制器和模型 |
| --- | --- |
| 搜索 / 转链 | `AppCpsGoodsController`、`AppCpsGoodsSearchReqVO`、`AppCpsGoodsSearchResult`、`AppCpsGoodsRespVO`、`AppCpsLinkReqVO`、`AppCpsLinkRespVO` |
| 订单 | `AppCpsOrderController`、`CpsOrderController` 及各自的分页请求和返回对象，分页限制见 `PageParam` |
| 场景推荐 | `OpenApiCpsRecommendController`、`OpenApiCpsSceneRecommendReqVO`、`OpenApiCpsSceneRecommendRespVO`、`CpsSceneRecommendationServiceImpl` |

下一步可查看[CPX 事件回传](/developer/cpx)或[工具接入与 AI 权限](/ai/mcp-server)。
