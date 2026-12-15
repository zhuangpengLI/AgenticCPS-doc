---
title: AI 能力中心、Skill 与工作流
description: 为运营和导购角色配置知识库、技能包与 MCP 工具，验证搜索、回答与权限范围。
---

# AI 能力中心、Skill 与可视化工作流 {#🎛️-ai-能力中心、skill-与可视化工作流}

能力中心负责管理角色能读取哪些资料、可调用哪些工具。以“回答社群常见问题并推荐在售商品”为例，可先在测试租户跑通以下流程。

1. 准备带有更新时间的优惠规则，建立测试知识库并验证是否能召回对应条目。
2. 创建导购测试角色，绑定知识库和只读商品工具。排除资产写入和管理操作。
3. 新建会话，分别问一个已收录问题和一个未收录问题。检查前者是否引用正确规则，后者是否明确说明资料不足。
4. 切换角色配置后，用新会话复测。若工具缺失，先核对工具发现状态、角色版本、租户和策略。

[查看 AI 对话权限边界](/ai/security-boundaries) · [浏览 MCP 工具目录](/ai/mcp-server#mcp-explorer)

---

## 一、聊天角色版本与会话不可变能力快照

- **版本化管理（`ai_chat_role_version`）**：修改导购角色的 Prompt、绑定工具或知识库时自动保留历史版本，随时可一键回滚。
- **渠道受众与风险约束**：明确区分管理端运营助手与会员端 C 端导购助手的能力边界，C 端角色严禁挂载高危管理或资产写工具。
- **不可变能力快照**：会话创建时冻结当前版本的角色能力快照，避免后台热改角色配置导致进行中的多轮对话行为漂移；支持管理员指定测试会员模拟验证归因效果。

---

## 二、治理型 AI Skill 与文件技能包

AgenticCPS 同时提供两种形态的 Skill 能力沉淀：

1. **治理型能力中心 Skill（`AiSkillController`）**：
   - 内置受保护的元技能 **`skill-creator`**，支持通过自然语言蓝图一键创建标准 Skill；
   - 严格遵循 **`DRAFT → REVIEWING → PUBLISHED → ARCHIVED`** 生命周期与版本回滚；
   - 提供**只读沙箱测试**，上线前即可验证工具调用与知识库召回表现。
2. **AI 文件技能包（`AiSkillPackage`）**：
   - 支持按租户上传和管理标准的目录型技能包（`SKILL.md`、`scripts/`、`reference/`）；
   - 智能体在对话过程中按需渐进式读取所需参考文档，兼顾专业度与 Token 成本。

![AI Skills 管理](/img/screenshots/admin-skills-management.png)

---

## 三、MCP 注册与策略治理中心

除了对外暴露自己的 CPS MCP Server，AgenticCPS 后台也可以作为 **MCP Client 治理中心（`AiMcpController`）**：
- 按租户登记本地或远程 MCP Server（支持 **SSE / Streamable HTTP**，支持 `NONE` / `BEARER` / `API_KEY` 认证）；
- 自动发现外部 MCP 工具列表，且**新发现的工具默认停用**，需经管理员审核加入策略白名单；
- 配套**高风险操作人工二次确认（`AiToolConfirmationController`）**（绑定有效期、租户、会话与所有者，防止重放攻击）及调用统计。确认机制不能替代资产写入禁令。

![MCP 注册与治理中心](/img/screenshots/admin-mcp-management.png)

---

## 四、RAG 知识库与 Tinyflow 可视化工作流

- **RAG 知识库（`AiKnowledge*`）**：支持 PDF/Word/Markdown 等文档导入、Markdown QA 专项切分、分段权重调整与召回效果在线测试，适合沉淀平台佣金规则、社群话术与客服 FAQ。
- **Tinyflow 可视化 DAG 工作流（`AiWorkflowController`）**：
  - 拖拽编排“用户输入 → 知识检索 → 调用 CPS 内部业务工具 → 大模型总结 → 生成推广文案/结果输出”的自动化流水线；
  - 已集成 **`CpsInternalNodeParser`**，可在工作流画布中直接选用内部 CPS 工具节点并展示清晰的中文名称与参数说明。
