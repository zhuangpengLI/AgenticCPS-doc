<template>
  <div id="mcp-explorer" class="cps-tool-card">
    <div class="cps-tool-header">
      <div class="cps-tool-title">
        <span>CPS / CPX 工具目录 · {{ tools.length }} 项</span>
        <span class="cps-tool-badge">仅展示登记信息</span>
      </div>
      <input
        v-model="keyword"
        type="search"
        aria-label="搜索 MCP 工具"
        placeholder="搜索工具名或用途，如 link / order / cpx..."
        class="tool-search"
      />
    </div>

    <div class="cps-tool-body">
      <div class="tabs-row">
        <button
          v-for="g in groups"
          :key="g"
          class="tab-btn"
          :class="{ active: activeGroup === g }"
          :aria-pressed="activeGroup === g"
          @click="activeGroup = g"
        >
          {{ g }} ({{ countGroup(g) }})
        </button>
      </div>

      <div class="risk-legend">
        <span class="r-badge READ_ONLY">READ_ONLY 只读</span>
        <span class="r-badge ATTRIBUTION_WRITE">ATTRIBUTION_WRITE 受控归因写入</span>
        <span class="r-badge ASSET_WRITE">ASSET_WRITE 资金红线（禁止 AI 对话直接调用）</span>
      </div>

      <p v-if="!filteredTools.length" role="status">当前分组没有匹配项，试试其他关键词或切换到“全部”。</p>
      <div v-else class="tool-list">
        <div v-for="t in filteredTools" :key="t.name" class="tool-item">
          <div class="tool-item-top">
            <code class="tool-name">{{ t.name }}</code>
            <span class="r-badge" :class="t.risk">{{ t.risk }}</span>
          </div>
          <div class="tool-group-tag">{{ t.group }}</div>
          <p class="tool-desc">{{ t.desc }}</p>
        </div>
      </div>

      <div class="config-box">
        <div class="config-head">
          <span>SSE 地址配置示例 · 请先在服务端排除资产写工具</span>
          <div class="config-controls">
            <input v-model="serverBase" aria-label="MCP SSE 地址" type="text" class="url-input" />
            <button class="copy-btn" @click="copyConfig">{{ copied ? '已复制' : '复制 JSON' }}</button>
          </div>
        </div>
        <pre class="json-preview">{{ mcpJson }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface McpTool {
  name: string
  group: string
  risk: 'READ_ONLY' | 'ATTRIBUTION_WRITE' | 'ASSET_WRITE'
  desc: string
}

const keyword = ref('')
const activeGroup = ref('全部')
const serverBase = ref('http://127.0.0.1:48080/sse')
const copied = ref(false)

const tools: McpTool[] = [
  { name: 'cps_search_goods', group: '商品搜索与深度分析', risk: 'READ_ONLY', desc: '多平台商品搜索，返回券后价、优惠券、佣金比例、预估返利和销量。' },
  { name: 'cps_find_resonance_goods', group: '商品搜索与深度分析', risk: 'READ_ONLY', desc: '聚合综合/销量/高佣/2 小时热销/全天热销，输出多来源共振商品与证据。' },
  { name: 'cps_find_alternatives', group: '商品搜索与深度分析', risk: 'READ_ONLY', desc: '寻找价格相近、销量可靠且佣金更优的替代商品候选。' },
  { name: 'cps_analyze_goods_detail', group: '商品搜索与深度分析', risk: 'READ_ONLY', desc: '分析商品价格带、优惠券、佣金、销量与平台覆盖（仅返回运营快照）。' },
  { name: 'cps_compare_prices', group: '商品搜索与深度分析', risk: 'READ_ONLY', desc: '跨平台或单平台比价，按券后价、返利和到手净价排序推荐。' },
  { name: 'cps_recommend_by_scene', group: '选品与决策建议', risk: 'READ_ONLY', desc: '按 AIoT 告警或自然语言场景需求推荐匹配 CPS 商品。' },
  { name: 'cps_list_selection_themes', group: '选品与决策建议', risk: 'READ_ONLY', desc: '查询已发布选品主题列表。' },
  { name: 'cps_recommend_from_selection_theme', group: '选品与决策建议', risk: 'ATTRIBUTION_WRITE', desc: '从已发布选品主题推荐商品（附带生成推广链接时涉及归因写入）。' },
  { name: 'cps_purchase_decision', group: '选品与决策建议', risk: 'READ_ONLY', desc: '结合 CPS 候选商品与外部证据生成购买决策建议。' },
  { name: 'cps_promotion_strategy_advice', group: '选品与决策建议', risk: 'READ_ONLY', desc: '按商品、人群、渠道、价格与归因约束生成推广策略建议。' },
  { name: 'cps_generate_link', group: '推广转链', risk: 'ATTRIBUTION_WRITE', desc: '为指定商品生成 CPS 推广/返利链接（短链、长链、口令与预估返利）。' },
  { name: 'cps_query_orders', group: '订单、画像与返利查询', risk: 'READ_ONLY', desc: '查询当前可信会员上下文下的 CPS 订单与返利状态。' },
  { name: 'cps_get_rebate_summary', group: '订单、画像与返利查询', risk: 'READ_ONLY', desc: '查询可信会员返利账户汇总、可用/待结算返利及近期记录。' },
  { name: 'cps_explain_rebate', group: '订单、画像与返利查询', risk: 'READ_ONLY', desc: '解释返利规则、6 级计算优先级与冻结结算流程。' },
  { name: 'cps_analyze_order_profile', group: '订单、画像与返利查询', risk: 'READ_ONLY', desc: '分析可信会员成交画像（订单数、GMV、返利、价格带与热销品）。' },
  { name: 'cps_analyze_order_trend', group: '订单、画像与返利查询', risk: 'READ_ONLY', desc: '分析可信会员已归因 CPS 订单的成交、客单价与返利时间趋势。' },
  { name: 'cps_get_rebate_balance', group: '资产与生态兑换', risk: 'READ_ONLY', desc: '查询当前可信会员可兑换（AVAILABLE）返利余额。' },
  { name: 'cps_query_exchange_status', group: '资产与生态兑换', risk: 'READ_ONLY', desc: '查询返利兑换 AI Token 的订单处理状态。' },
  { name: 'cps_create_token_exchange', group: '资产与生态兑换', risk: 'ASSET_WRITE', desc: '创建返利兑换 Token 订单（禁止向 AI 对话及 Agent 开放，应在服务端排除该工具）。' },
  { name: 'cpx_list_tasks', group: 'CPX 任务与内容', risk: 'READ_ONLY', desc: '查询已发布的 CPX/CPS 推广任务列表。' },
  { name: 'cpx_get_task_detail', group: 'CPX 任务与内容', risk: 'READ_ONLY', desc: '查询单个 CPX/CPS 任务详情与规则。' },
  { name: 'cpx_generate_tracking_link', group: 'CPX 任务与内容', risk: 'ATTRIBUTION_WRITE', desc: '生成 CPX/CPS 任务跟踪链接并绑定可信会员归因。' },
  { name: 'cpx_query_conversions', group: 'CPX 任务与内容', risk: 'READ_ONLY', desc: '查询可信会员上下文下的 CPX/CPS 转化明细。' },
  { name: 'cpx_recommend_tasks_by_scene', group: 'CPX 任务与内容', risk: 'READ_ONLY', desc: '按业务或流量场景推荐匹配的 CPX/CPS 任务。' },
  { name: 'cpx_search_articles', group: 'CPX 任务与内容', risk: 'READ_ONLY', desc: '搜索 CPX/CPS 平台运营教程与推广资讯。' }
]

const groups = [
  '全部',
  '商品搜索与深度分析',
  '选品与决策建议',
  '推广转链',
  '订单、画像与返利查询',
  '资产与生态兑换',
  'CPX 任务与内容'
]

function countGroup(g: string) {
  return g === '全部' ? tools.length : tools.filter((t) => t.group === g).length
}

const filteredTools = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return tools.filter((t) => {
    if (activeGroup.value !== '全部' && t.group !== activeGroup.value) return false
    if (!kw) return true
    return `${t.name} ${t.group} ${t.risk} ${t.desc}`.toLowerCase().includes(kw)
  })
})

const mcpJson = computed(() =>
  JSON.stringify(
    {
      mcpServers: {
        'cps-mcp-server': {
          url: serverBase.value.trim() || 'http://127.0.0.1:48080/sse',
          transport: 'sse'
        }
      }
    },
    null,
    2
  )
)

async function copyConfig() {
  try {
    await navigator.clipboard.writeText(mcpJson.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = false
  }
}
</script>

<style scoped>
.tool-search {
  max-width: 100%;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  width: 260px;
}

.tabs-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}

.tab-btn {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12px;
  cursor: pointer;
}

.tab-btn.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
  font-weight: 600;
}

.risk-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.r-badge {
  overflow-wrap: anywhere;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
}

.r-badge.READ_ONLY {
  background: var(--cps-green-soft);
  color: var(--cps-green);
}

.r-badge.ATTRIBUTION_WRITE {
  background: var(--cps-gold-soft);
  color: var(--cps-gold);
}

.r-badge.ASSET_WRITE {
  background: var(--cps-red-soft);
  color: var(--cps-red);
}

.tool-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr));
  gap: 10px;
  max-height: 400px;
  overflow-y: auto;
  padding-right: 4px;
  margin-bottom: 18px;
}

.tool-item {
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 12px;
  background: var(--vp-c-bg);
}

.tool-item-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.tool-name {
  overflow-wrap: anywhere;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.tool-group-tag {
  font-size: 11px;
  color: var(--vp-c-text-3);
  margin: 4px 0;
}

.tool-desc {
  margin: 0;
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  line-height: 1.5;
}

.config-box {
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  background: var(--vp-c-bg);
  overflow: hidden;
}

.config-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  background: var(--vp-c-bg-alt);
  border-bottom: 1px solid var(--vp-c-border);
  font-size: 12.5px;
  font-weight: 600;
}

.config-controls {
  max-width: 100%;
  flex-wrap: wrap;
  display: flex;
  align-items: center;
  gap: 8px;
}

.url-input {
  max-width: 100%;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 12px;
  width: 220px;
}

.copy-btn {
  padding: 4px 12px;
  border-radius: 6px;
  border: none;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.json-preview {
  margin: 0;
  padding: 12px 14px;
  font-size: 12.5px;
  overflow-x: auto;
  color: var(--vp-c-text-1);
}
</style>
