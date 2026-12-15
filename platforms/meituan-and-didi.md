---
title: 美团联盟与滴滴出行接入指南
description: 配置美团媒体券、城市和业务线，核对滴滴 DUnion 活动 ID、推广位、H5 转链与订单归因。
---

# 美团联盟与滴滴出行接入指南 {#💛-美团联盟与滴滴-dunion-sdk-接入指南}

做本地生活推广时，先确定用户要打开的页面。美团可查询券并生成推广链接，滴滴直连需要有效活动 ID。两者都要申请相应的媒体应用和推广权限。

<span id="meituan"></span>

## 一、美团联盟（`meituan`）接入指南

### 1.1 官方直连（`MeituanOfficialVendorClient`）

1. 前往[美团联盟媒体平台](https://media.meituan.com/)核对应用、媒体与业务线授权。
2. 在[平台配置中心](/platforms/onboarding-center)选择 `meituan → official`，填写 `appKey`、`appSecret` 及推广位。按场景确认 `cityId`、`bizLine` 和 `linkType`。
3. 在有效城市搜索可推广券，打开生成的链接，核对目标页面、适用城市和有效期。
4. 查单时使用付款或更新时间范围，核对订单明细与佣金。查询为空时，检查城市、业务线与查询时间是否对应。

### 1.2 聚合活动接入 {#_1-2-个人零门槛替代方案}

若使用[聚推客](/platforms/vendor-aggregators#jutuike)等活动通道，以该账号能读取的活动列表为准。先核对活动有效期、落地页及跟踪标记，再检查相同通道的订单回传。

<span id="didi"></span>

## 二、滴滴出行联盟（`didi`）与仓内 DUnion SDK

后端通过 `qiji-module-cps-sdk-dunion` 和 `DidiOfficialVendorClient` 生成 H5 推广链接并查询订单。该客户端未实现通用商品搜索，在商品广场搜不到打车活动属于预期情况。

### 2.1 官方接入步骤 {#_2-1-官方接入步骤-支持个人与企业}

1. 在[滴滴出行联盟](https://union.didi.cn/)申请应用、活动与推广位。
2. 选择 `didi → official`，按下表填入凭据，执行连接测试。
3. 使用获准推广的活动生成 H5 链接，检查活动页面与回传数据。

| 联盟参数 | AgenticCPS 字段 | 说明 |
| --- | --- | --- |
| `App-Key` | `appKey` | 应用标识 |
| `accessKey` | `appSecret` | 由 `DidiUnionClientFactory` 传给 SDK |
| `promotionId` | `adzoneId` 或 `defaultAdzoneId` | 正整数，优先使用请求指定的推广位 |
| `activityId` | `goodsId` | 正整数，传活动标识 |

### 2.2 业务调用注意事项（重要）

- 搜索返回 `CAPABILITY_UNSUPPORTED` 时，改从活动入口选择素材。
- 若未生成链接，核对活动 ID、推广位及上游返回信息。连接测试使用订单查询，不能证明转链已获授权。
- 转链使用 `source_id` 传递来源信息。匿名标记不能单独识别会员，需与服务端记录及订单回传核对。继续阅读[订单归因](/features/order-and-funds-safety)。
