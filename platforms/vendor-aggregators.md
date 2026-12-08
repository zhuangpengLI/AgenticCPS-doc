# 🟢 聚合供应商接入实操（大淘客 / 好单库 / 订单侠 / 聚推客）

对绝大多数个人开发者与一人公司而言，直接接入第三方聚合供应商是 **最快上线、零软著、零保证金** 的最佳路径。本文逐一拆解 4 大零/低门槛聚合商的字段映射与实战避坑点。

---

## 一、核心路由原理

AgenticCPS 将「平台（`cps_platform`）」与「供应商（`cps_api_vendor`）」解耦存储：

```text
搜索 / 转链 / 订单请求
  -> 按 platformCode（如 taobao / jd / pdd / vip / union）定位激活的 active_vendor_code
  -> 查 cps_api_vendor(vendorCode + platformCode)
  -> 路由到对应 Java VendorClient（如 DtkTaobaoVendorClient / HdkJdVendorClient / Dingdanxia*）
```

---

## 二、大淘客（`dataoke`）接入配置

- **覆盖平台**：`taobao`（超选库/热搜/联想/榜单/图搜/查券/高效转链/活动/订单）、`jd`（搜索/转链/订单）、`pdd`（搜索/转链/订单）
- **签名算法**：代码自动完成 `MD5(appKey=...&timer=...&nonce=...&key=appSecret)` 大写签名（`signRan`），无需手工计算。

| 大淘客字段 | 后台填入位置 | 说明 |
| :--- | :--- | :--- |
| `AppKey` | `app_key` | 大淘客开放平台应用 Key |
| `AppSecret` | `app_secret` | 签名密钥（加密落库） |
| `API Base URL` | `api_base_url` | 默认 `https://openapi.dataoke.com/api` |
| 京东 `unionId` / 授权 Key | `auth_token` | 仅配置 `dataoke:jd` 转链与查单时必填 |
| 默认推广位 PID | `default_adzone_id` | 淘宝（`mm_xxx_xxx_xxx`）或拼多多 PID |

---

## 三、好单库（`haodanku`）接入配置与高发避坑

- **覆盖平台**：`taobao` / `jd` / `pdd` / `vip`（搜索、转链、游标订单与外部历史参考），`eleme`（淘宝闪购转链、订单与连接测试），以及多平台活动同步。

| 好单库字段 | 后台填入位置 | 说明 |
| :--- | :--- | :--- |
| `apikey` | `app_key` | 好单库开放平台接口鉴权 Key（必填） |
| `API Base URL` | `api_base_url` | **推荐保留 `https://v2.api.haodanku.com`**（代码会按具体接口自动修正 v2/v3 域名） |
| 京东 `unionId` | `auth_token` 或 `extra_config.union_id` | **京东转链必填**，须与三段式 PID 前缀一致（如 `2018437167`） |
| 京东三段式 PID | `default_adzone_id` | 格式 `unionId_siteId_adzoneId`（如 `2018437167_4100531328_3107726628`） |
| 好单库授权淘宝账号名 | `auth_token` 或 `extra_config.tb_name` | 淘宝会场转链需要 |
| 好单库授权京东账号 ID | `extra_config.jd_user_id` | **选填！常规公共池搜索不要填** |

::: danger 最高频避坑：`unionId` 千万不要填成 `jd_user_id`！
- **`unionId`** 是京东联盟用户 ID，应填在 `auth_token`（或 `extra_config.union_id`），用于 `/get_jditems_link` 转链与归因。
- **`jd_user_id`** 是好单库后台完成京东官方授权后的账号 ID，常规搜索走公共池**不需要填写**。如果误把 `unionId` 填进 `jd_user_id`，好单库会返回 HTTP 500 拦截提示，导致商品搜索返回 0 条！
:::

::: tip 好单库版本路由提示
请勿手动把基础域名强行改为 v3：淘宝超级搜索/转链、京东搜索与订单使用 v3，而淘宝频道、拼多多/唯品会搜索及普通账号转链使用 v2。代码已内置逐接口域名路由，保留 `https://v2.api.haodanku.com` 即可。
:::

---

## 四、订单侠（`dingdanxia`）接入配置

- **覆盖平台**：`taobao`、`jd`、`pdd`、`vip` 四大主流电商。
- **核心能力**：统一商品搜索、淘口令/链接内容解析、高佣推广转链、订单查询与连接自检。
- **配置要点**：在订单侠开放平台实名注册获取 `apikey`，完成对应电商平台授权后，在「平台配置中心」为目标平台选择 `dingdanxia` 填入凭据与默认推广位即可。强烈建议将订单侠与大淘客/好单库互设为主备供应商，提升接口可用率。

---

## 五、聚推客（`jutuike`）接入配置

- **定位与覆盖**：专注外卖（美团/饿了么）、打车（滴滴/高德）、同程旅行（机票/酒店/火车票）、电影票、话费电费与大促会场的一站式 CPS/CPA 活动聚合。
- **平台标识**：聚推客当前适配器使用 **`platformCode = union`**，定位为活动与统一订单入口，而非电商商品库搜索引擎。

| 聚推客字段 | 后台填入位置 | 说明 |
| :--- | :--- | :--- |
| `apikey` | `app_key` | 聚推客开放平台个人/企业零门槛生成 |
| `API Base URL` | `api_base_url` | 默认 `http://api.jutuike.com` |
| 核心已适配接口 | 自动调用 | `/union/act_list`（活动列表）、`/union/act`（`sid` 归因转链）、`/union/orders`（统一订单） |

配置完成后，进入管理后台 **「CPS 联盟 → 活动中心」** 点击「同步活动」，即可批量拉取并一键分发生活出行高转化活动卡片。
