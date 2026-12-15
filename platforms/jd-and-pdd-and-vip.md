---
title: 京东、拼多多与唯品会接入指南
description: 对照京东自查与工具商模式、拼多多商品签名及唯品会渠道字段，配置商品推广、查单和售后核对。
---

# 京东、拼多多与唯品会接入指南 {#❤️-京东、拼多多与唯品会接入指南}

三种通道都有商品搜索、转链和查单实现。先在目标平台申请推广账号、应用及对应接口权限，再到[平台配置中心](/platforms/onboarding-center)按平台保存配置。资质、费用和授权范围以各平台对该账号的审核结果为准。

<span id="jd"></span>

## 一、京东联盟（`jd`）接入指南

### 1.1 官方直连资质与准备

1. 在[京东联盟](https://union.jd.com/)和[京东开放平台](https://open.jd.com/)确认应用、媒体与推广位属于预期主体。
2. 选择 `jd → official`，配置应用和推广位。根据业务区分自己的推客订单与代其他推客查单。
3. 测试京东商品搜索、优惠券与推广链接。用已授权的订单样本核对 SKU、订单行与推广位，避免只核对父订单号。

### 1.2 后台配置字段

| 字段 | 用法 |
| --- | --- |
| `appKey` / `appSecret` | 京东应用凭据 |
| `defaultAdzoneId` | 三段式 PID，格式为 `unionId_siteId_positionId` |
| `extraConfig.jdOrderQueryMode` | 默认 `self` 查自有订单，`tool` 用于已授权的工具商代查 |
| `extraConfig.authKey` | `tool` 模式需填写推客授权 Key，`self` 模式不发送该参数 |
| `authToken` | 需要 OAuth 的业务按授权信息填写，区别于推客授权 Key |

若查单报权限不足，先确认账号的自查或代查场景。`JdOfficialVendorClient` 的订单行查询按创建或更新时间筛选，核对时间窗口时不要直接换成付款时间。使用好单库的京东接口时，另见[聚合字段说明](/platforms/vendor-aggregators#haodanku)。

<span id="pdd"></span>

## 二、拼多多联盟（`pdd`）接入指南

### 2.1 官方直连准备 {#_2-1-官方直连-official-pdd-高门槛说明}

1. 在[多多进宝](https://jinbao.pinduoduo.com/)和[拼多多开放平台](https://open.pinduoduo.com/)核对多多客应用、推广场景及推广位授权。
2. 在 `pdd → official` 填写应用凭据与默认推广位。转链需要 `p_id` 和搜索返回的 `goods_sign`，商品数字 ID 不能替代签名。
3. 用当前供应商重新搜索后生成链接。若转链缺少签名，检查是否切换了供应商或复用了旧商品记录。增量查单时再核对更新时间窗口与分页进度。

### 2.2 聚合接入 {#_2-2-零保证金冷启动方案-推荐}

可选大淘客、好单库或订单侠。先在供应商后台完成拼多多授权，再填写分配的应用凭据与推广位。连接可用后单独核对商品详情、转链和订单，勿假设不同供应商的商品标识可以通用。

<span id="vip"></span>

## 三、唯品会联盟（`vip`）接入指南

### 3.1 官方直连（`official:vip`）

1. 在[唯品会联盟](https://union.vip.com/)与[唯品会开放平台](https://vop.vip.com/)申请对应权限，记录应用和渠道信息。
2. 选择 `vip → official`，填写 `appKey`、`appSecret`，按账号设置渠道标记和授权信息。
3. 用在售商品验证推广链接，再按创建或更新时间核对订单行。`VipOfficialVendorClient` 也有退款查询实现，售后需核对原订单、商品标识和售后单号。

### 3.2 聚合备灾通道

可评估好单库或订单侠。切换前保留原通道订单和售后跟踪依据，分别验证新通道的会员标识、成交记录和退款识别。下一步查看[订单与返利核对](/features/order-and-funds-safety)。
