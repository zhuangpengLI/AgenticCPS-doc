# 💛 美团联盟与滴滴 DUnion SDK 接入指南

本地生活外卖与出行打车是极高频的刚需复购场景，非常契合社群运营与移动端 H5 返利留存。AgenticCPS 原生内置了 **美团联盟官方（Shepherd Gateway）** 与 **仓内加固滴滴 DUnion Java SDK**，同时也兼容聚推客活动零门槛过渡。

---

## 一、美团联盟（`meituan`）接入指南

### 1.1 官方直连（`MeituanOfficialVendorClient`）
- **注册入口**：[美团联盟媒体平台](https://media.meituan.com/) · [美团开放平台](https://openapi.meituan.com/)
- **准入资质**：企业法人营业执照、合规媒体资产备案（自有 App 需软著 + 上架证明 + App ICP；公众号/小程序需主体认证）及合规开票纳税人资质。
- **核心能力**：外卖、闪购、到店餐饮与团购卡券选品、自动化转链、Deeplink / 微信小程序唤起路径生成、增量订单同步与佣金结算。
- **后台配置**：在「平台配置中心」选择 `meituan → official`，填入 Shepherd Gateway 对应的 `appKey`、`appSecret` 与推广位标识，通过「连接检测」后发布。

### 1.2 个人零门槛替代方案
若暂未具备企业主体与媒体备案，推荐直接使用 **聚推客（`jutuike`）** 或 **好单库（`haodanku`）** 的活动同步能力，一键拉取美团外卖红包、闪购神券与到店活动，使用 `sid` 完成会员归因与统一结算。

---

## 二、滴滴出行联盟（`didi`）与仓内 DUnion SDK

AgenticCPS 在后端专门设立了独立的 **`qiji-module-cps-sdk-dunion`** 子模块，对滴滴联盟官方 SDK 进行了工程级加固：
- 完整保留 `cn.didi.union` 包与官方签名算法；
- 增强可配置网关地址与超时控制、结构化 HTTP 与业务错误处理、参数安全编码及敏感密钥脱敏日志；
- 由 `DidiOfficialVendorClient` 与 `DidiPlatformClientAdapter` 统一接入框架。

### 2.1 官方接入步骤（支持个人与企业）
1. 前往 [滴滴出行联盟 (DUnion)](https://union.didi.cn/) 注册（个人或企业均可）。
2. 创建媒体渠道与推广位，记录 **`promotionId`**，并在开发者设置中获取 **`App-Key`** 与 **`accessKey`**。
3. 在管理后台 **「平台配置中心」** 选择 `didi → official`，录入凭据与默认推广位。
4. 使用后台内置的 **滴滴联盟连接测试与归因诊断接口** 校验签名联通性与推广素材拉取结果。

### 2.2 业务调用注意事项（重要）
- **定位为活动推广平台**：滴滴联盟没有通用电商 SKU 搜索接口。AgenticCPS 在全平台聚合商品搜索时会自动跳过 `didi`；若调用方强行指定 `platformCode = didi` 执行商品关键词搜索，系统会返回结构化 `CAPABILITY_UNSUPPORTED`（附带 `platform` / `vendor` / `capability` 明细）。
- **转链参数映射**：调用标准转链接口时，将 `goodsId` 作为滴滴 `activityId` 传入，默认返回可投放的 H5 链接，并支持微信小程序路径与推广海报生成。
- **归因与订单**：订单同步覆盖打车、加油、代驾等场景，并严格遵循系统统一的可信归因与资金台账基线。
