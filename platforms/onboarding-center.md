# ⚙️ 平台配置中心五步向导

为了彻底告别在“平台管理、供应商管理、推广位管理、返利配置”四张页面之间反复跳转与配置漂移，AgenticCPS 将所有联盟接入收敛至统一的 **平台配置中心**。

- **管理后台菜单**：`联盟配置 → 平台配置中心`
- **前端路由**：`/cps-config/platform-onboarding`
- **后端根路径**：`/admin-api/cps/platform-onboarding`

![平台配置中心五步向导](/img/screenshots/admin-platform-config.png)

---

## 一、五步标准工作流

```text
Step 1 平台信息 ──▶ Step 2 供应商配置 ──▶ Step 3 推广位(PID) ──▶ Step 4 返利规则 ──▶ Step 5 检测并发布
```

1. **Step 1 · 平台信息**：选择目标平台（如 `taobao`、`jd`、`pdd`、`vip`、`douyin`、`meituan`、`eleme`、`didi`），设置启用状态、展示顺序与基础元信息。
2. **Step 2 · 供应商配置与主备切换**：
   - 绑定主供应商（`activeVendorCode`，例如官方直连或大淘客/好单库/订单侠/聚推客/穿山甲）；
   - 录入 `appKey`、`appSecret`、`authToken`、`apiBaseUrl` 及扩展 JSON（`extraConfig`）；
   - 支持配置多个备用供应商与优先级，实现主供应商一键切换；
   - **安全保护**：所有敏感凭证通过 `EncryptTypeHandler` 加密落库，编辑页自动脱敏，留空提交保留原密钥。
3. **Step 3 · 推广位（Adzone / PID）管理**：
   - 配置各供应商的默认推广位（`defaultAdzoneId`），支持批量粘贴导入本地推广位（`/admin-api/cps/adzone/batch-create`）；
   - 渠道推广位与会员专属推广位分别校验，防止混用导致订单丢归因。
4. **Step 4 · 平台级默认返利比例**：
   - 设置平台默认返利比例（位于 6 级返利优先级中的第 5 级，兜底于全局默认之上）。
5. **Step 5 · 草稿检测与事务级发布**：
   - 系统先保存当前租户的加密编辑态草稿（`cps_platform_onboarding_draft`）；
   - 点击 **「连接检测」** 对草稿版本和配置指纹执行结构校验、能力完整性校验与真实上游联通性测试；
   - 检测失败时仍可保存草稿待完善，**绝不污染线上运行态**；
   - 检测通过点击 **「发布」** 后，系统在**同一数据库事务**内依次更新 `cps_api_vendor → cps_adzone → cps_rebate_config → cps_platform`，并在事务提交成功后统一失效平台、供应商与返利缓存。

---

## 二、内置门禁保护机制

- **能力未就绪拦截（`VENDOR_CAPABILITY_NOT_READY`）**：如果某官方供应商实现仅包含 `CONNECTION_TEST` 骨架而缺少真实业务能力，系统在保存启用前直接拒绝，避免线上静默报错。
- **并发编辑冲突防护**：草稿携带版本号与稳定配置指纹，多人协作或重复点击不会产生“半发布”的脏运行态。
- **连接自检直达**：也可随时在平台列表调用 `GET /admin-api/cps/platform/test-connection?platformCode=xxx`，快速定位上游密钥过期、IP 白名单或限流原因。
