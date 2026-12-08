# ❤️ 京东、拼多多与唯品会接入指南

本文介绍 **京东联盟（`jd`）**、**拼多多联盟（`pdd`）** 与 **唯品会联盟（`vip`）** 三大主流电商的官方直连资质、聚合降级策略及配置细节。

---

## 一、京东联盟（`jd`）接入指南

京东联盟官方直连（`JdOfficialVendorClient` + `JdOfficialExtendedClient` + `JdOfficialManagementClient`）在 AgenticCPS 中实现度极高，成长期推荐**优先切换为官方直连**。

### 1.1 官方直连资质与准备
- **入口**：[京东联盟](https://union.jd.com/) · [京东开放平台 (JOS)](https://open.jd.com/)
- **门槛**：个人或企业主体均可；需具备 ICP 备案网站、已上架 App（含软著）或达标社交媒体渠道备案。
- **核心能力**：
  - 商品查询、京粉精选、猜你喜欢、优惠券状态校验与链接解析；
  - **三模式转链**：支持通用推广（`common`）、社交媒体（`social`）与工具商（`tool`）三种转链策略；
  - 官方活动拉取与一键转链、增量订单明细行（`order.row.query`）与礼金订单合并（`order.bonus.query`）；
  - 远程推广位 / PID 创建与渠道关系 ID 同步。

### 1.2 后台配置字段
| 字段 | 填写示例 / 说明 |
| :--- | :--- |
| `appKey` / `appSecret` | 京东开放平台应用密钥 |
| `defaultAdzoneId` | 京东联盟**三段式 PID**，格式 `unionId_siteId_adzoneId` |
| `authToken` | 可选，工具商授权 Token 或配合 `unionId` 使用 |

::: tip 冷启动降级方案
如果尚未完成网站备案或官方媒体审核，可在「平台配置中心」将京东主供应商先设为 **大淘客（`dataoke`）**、**好单库（`haodanku`）** 或 **订单侠（`dingdanxia`）**。注意使用好单库京东转链时，务必将 `unionId` 填在 `auth_token` 而非 `jd_user_id`。
:::

---

## 二、拼多多联盟（`pdd`）接入指南

### 2.1 官方直连（`official:pdd`）高门槛说明
- **入口**：[多多进宝](https://jinbao.pinduoduo.com/) · [多多客开放平台](https://open.pinduoduo.com/)
- **资质门槛（🔴 需保证金）**：需提交企业或个体工商户营业执照、推广场景说明与备案域名，并按所申请接口权限包缴纳平台风险保证金。
- **适用时机**：日均拼多多订单量稳定且希望直连降低中间损耗的成长/成熟期团队。

### 2.2 零保证金冷启动方案（推荐）
AgenticCPS 已在 **大淘客（`dataoke`）**、**好单库（`haodanku`）** 与 **订单侠（`dingdanxia`）** 三家聚合供应商中完整实现了拼多多商品搜索、转链与订单同步：
1. 在目标聚合商后台开通拼多多推广位授权；
2. 在 AgenticCPS 平台配置中心为 `pdd` 选择对应聚合商，填入 `appKey` / `appSecret` 与拼多多 PID（`default_adzone_id`）；
3. 点击「连接检测」验证通过即可发布，免交官方保证金快速跑通业务。

---

## 三、唯品会联盟（`vip`）接入指南

唯品会是官方直连最友好的电商平台之一，**个人与企业实名均可接入，无硬性软著或保证金要求**。

### 3.1 官方直连（`official:vip`）
- **入口**：[唯品会联盟](https://union.vip.com/) · [唯品会开放平台 (VOP)](https://vop.vip.com/)
- **实现协议**：内置 `VipOfficialVendorClient`（VOP SDK 2.0 + HMAC-MD5 签名）。
- **核心能力**：品牌特卖商品搜索、单品/活动高佣转链、实时订单同步、售后退款追踪与连接检测。
- **配置方式**：创建 VOP 应用获取 `appKey`、`appSecret` 与渠道 PID，直接在「平台配置中心」录入即可上线。

### 3.2 聚合备灾通道
如需统一聚合入口或做主备容灾，亦可为 `vip` 配置 **好单库（`haodanku`）** 或 **订单侠（`dingdanxia`）** 作为备用供应商。
