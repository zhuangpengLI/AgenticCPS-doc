---
title: AI 编程与协作指南
description: 面向二次开发的目录定位、需求描述和测试方法，涵盖供应商适配、导购工具和页面修复。
---

# AI 编程与协作指南 {#⚡-ai-编程与-vibe-coding-协作范式}

AgenticCPS 从工程架构、文档组织到自动化测试，天然为 **AI 编程（AI-Assisted Coding）** 与 **Vibe Coding（一人公司高频迭代）** 而设计。哪怕你只有一个人，也能依靠清晰的仓库边界与 AI 编码代理（Codex / Antigravity / Claude Code / Cursor），以可审计、可回滚的方式持续演进复杂业务。

---

## 一、为什么 AgenticCPS 特别适合一人公司 Vibe Coding？

1. **低 Token 噪声的 `AGENTS.md` + `docs/project-map.md`**：仓内提供精简规则手册和实时模块地图，AI 无需盲扫全库即可精确定位 Controller、Service、VendorClient 与前端视图。
2. **高度模式化的扩展接口**：新增电商平台只需实现 `CpsPlatformClient` / `CpsApiVendorClient` 并注册描述符；新增 AI 工具只需遵循 MCP 风险分级登记和契约测试模板。
3. **金融级 TDD 与防回归护栏**：返利冻结扣减、Token 兑换 Saga、租户隔离、OpenAPI 签名与 AI 安全红线均沉淀为自动化单元测试与 Playwright / Midscene E2E 校验。
4. **双通道解耦防踩坑**：业务层与上游供应商彻底解耦，AI 重构某家平台适配代码时不会波及订单主流程和资产台账。

---

## 二、推荐的 4 步人机协作节奏

```text
1. 先说清业务结果与红线 ──▶ 2. 让 AI 先读地图与契约 ──▶ 3. 先写最小失败测试(TDD) ──▶ 4. 小步实现与人机共验
```

1. **先说清结果与边界**：明确用户场景、输入输出、涉及表/接口以及不可触碰的安全底线（例如“不改动资产台账”、“拒绝请求体 memberId”）。
2. **强制先读后改**：让 AI 先检索 `docs/project-map.md`、目标模块的现有 Service / MCP Tool 与前端组件，优先复用已有基础设施（如 `AiModelFactory`、`CpsRebateAssetService`、`CpsPlatformClientFactory`）。
3. **TDD 小步提交**：行为变更先写最小失败用例并证明它失败，再完成最小实现让测试变绿，保持 diff 干净、可独立回滚。
4. **人机分工验收**：AI 负责代码检索、实现、单测、TypeScript 检查与 Playwright 回归；维护者把关业务合理性、资金安全、第三方平台合规与线上发布风险。

---

## 三、可直接套用的高命中 Prompt 示例

### 示例 1：给 AI 购物助手新增能力
> 为 AI 购物助手增加「按预算 + 场景推荐高性价比商品」能力。请先阅读 `AGENTS.md`、`docs/project-map.md` 与 `qiji-module-cps-biz/mcp/tool/` 下现有的搜索、比价与选品工具，严格复用已有接口并遵守 AI 对话只读安全红线；先列出需要改动的文件清单与验收标准，补充最小单元测试后实现，并汇报测试验证结果。

### 示例 2：修复管理后台页面交互 Bug
> 修复 `frontend/admin-vue3` 中返利工具箱批量转链空行过滤异常的问题。请先在 `frontend/admin-vue3/e2e` 编写可复现该问题的 Playwright 测试，证明复现失败后再修复代码，最后运行定向 E2E 与 `pnpm ts:check` 验证通过。

### 示例 3：按规范接入新聚合供应商接口
> 参考 `docs/cps-platforms-and-vendors-guide.md` 与现有 `Dingdanxia*VendorClient` 实现，为某平台补充活动拉取方法。要求：凭据必须加密存储且日志脱敏，缺少能力时返回结构化 `CAPABILITY_UNSUPPORTED`，并补充契约单测。

---

## 四、仓内开发红线速查（AI 必须遵守）

- **数据库增量规范**：表结构改动须同步更新 `<module>-all.sql` 并向 `<module>-update.sql` 末尾追加带时间戳的变更块，随后使用 `python script/update_schema_version.py` 递增 Patch 版本号（如 `v2.1.0 → v2.1.1`）。
- **Spring AI 2.0 规范**：改动 AI 模块前先核对 `docs/spring-ai-development-guide.md`，禁止在 Controller 直接 new 模型、禁止记录未脱敏 Prompt 与工具密文参数。
- **中文 UTF-8 编码保护**：Windows 环境避免用旧版 PowerShell `Get-Content` / `Set-Content` 覆写含中文文件，统一使用 UTF-8 工具读写并校验解码无乱码。
