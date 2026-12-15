---
title: 聚合供应商接入实操
description: 配置大淘客、好单库、订单侠、聚推客等通道，对照京东授权字段、淘宝推广位与活动回传参数排查问题。
---

# 聚合供应商接入实操 {#🟢-聚合供应商接入实操-大淘客-好单库-订单侠-聚推客}

已有聚合账号、希望用同一套后台管理多个平台时，先核对供应商账号下各平台的应用授权、媒体与推广位。接入抖音电商请看[穿山甲指南](/platforms/douyin-and-csj#csj)。

## 一、核心路由原理

在[平台配置中心](/platforms/onboarding-center)选择平台、配置供应商和推广位、保存草稿并测试。系统按 `vendorCode:platformCode` 查找对应的客户端，例如 `haodanku:jd`。具体请求还受指定供应商、主通道、接口能力与订单策略影响。配置备用供应商后，仍要分别验证不同场景是否支持回退。

<span id="dataoke"></span>

## 二、大淘客（`dataoke`）接入配置

淘宝支持物料搜索、热搜、口令解析、转链和订单查询，京东与拼多多有各自的搜索、推广和查单适配。按平台建立配置，应用签名由客户端完成。

| 来源 | 配置字段 | 用途 |
| --- | --- | --- |
| 开放平台应用 | `appKey`、`appSecret` | 调用大淘客接口 |
| 服务地址 | `apiBaseUrl` | 客户端默认地址为 `https://openapi.dataoke.com/api` |
| 推广位 | `defaultAdzoneId` | 填对应平台的推广位 |
| 京东联盟 ID | `extraConfig.unionId` 或 `extraConfig.union_id` | 京东推广 |
| 京东订单授权 Key | `extraConfig.authKey` 或 `extraConfig.orderKey` | 京东订单查询 |

京东推广与查单的参数含义不同。`DtkJdVendorClient` 在两处均可回退读取 `authToken`，建议分开填写以上扩展字段，避免误用同一个值。

<span id="haodanku"></span>

## 三、好单库（`haodanku`）接入配置与高发避坑

淘宝、京东、拼多多与唯品会可分别配置商品通道。淘宝闪购只提供活动转链、订单查询与连接测试。选择不同平台时，分开保存相应授权信息。

| 来源 | 配置字段 | 用途 |
| --- | --- | --- |
| 好单库 `apikey` | `appKey` | 接口鉴权 |
| 服务地址 | `apiBaseUrl` | 必填，常用 `https://v2.api.haodanku.com`，避免统一改写不同接口的版本路径 |
| 京东 `unionId` | `authToken` 或 `extraConfig.union_id` | 京东推广，核对三段式 PID 前缀 |
| 京东推广位 | `defaultAdzoneId` | 格式为 `unionId_siteId_positionId` |
| 淘宝授权账号名 | `extraConfig.tb_name` | 按淘宝会场接口要求配置 |
| 好单库授权京东账号 ID | `extraConfig.jd_user_id` | 仅在使用相应授权账号时填写 |

若京东公共池搜索没有结果，先检查是否把 `unionId` 误填为 `jd_user_id`。前者是京东联盟 ID，后者是好单库授权账号 ID。再检查上游返回码和筛选条件。

<span id="dingdanxia"></span>

## 四、订单侠（`dingdanxia`）接入配置

1. 在订单侠获取 `apikey`，为淘宝、京东、拼多多或唯品会完成相应授权。
2. 选择对应平台与 `dingdanxia`，将接口密钥填入 `appKey`，核对必填的 `apiBaseUrl`（客户端默认地址为 `https://api.tbk.dingdanxia.com`），配置推广位并测试。
3. 先粘贴一条已知平台的链接做解析，再转链并核对落地商品和推广位。解析为空时，核对链接类型与来源平台。订单同步仍需对应账号的查单权限。

<span id="jutuike"></span>

## 五、聚推客（`jutuike`）接入配置

`JutuikeUnionVendorClient` 使用 `platformCode = union`。该通道按活动进行推广，实际可选的外卖、出行等活动以账号返回为准。

1. 将聚推客 `apikey` 填入 `appKey`，在[活动中心](/features/activity-and-selection)读取活动列表。
2. 检查活动名称、ID 和有效期，使用 `act_id` 对应的活动转链，保存来源标记 `sid`。
3. 通过同一供应商核对统一订单。能拉取 `/union/act_list` 只证明活动列表调用成功，仍需分别验证 `/union/act` 和 `/union/orders`。

以上均为服务端向供应商发起的调用。如要了解系统自有的接口范围，查看[开发者中心](/developer/overview)。
