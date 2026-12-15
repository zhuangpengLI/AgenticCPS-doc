<template>
  <div id="rebate-sim" class="cps-tool-card">
    <div class="cps-tool-header">
      <div class="cps-tool-title">
        <span>6 级返利优先级与推广员分账模拟器</span>
        <span class="cps-tool-badge gold">本地试算 · 非实际结算</span>
      </div>
      <span class="header-hint">遵循：会员指定平台 → 会员全平台 → 等级指定平台 → 等级全平台 → 平台默认 → 全局默认</span>
    </div>

    <div class="cps-tool-body">
      <div class="sim-grid">
        <div class="sim-panel">
          <h4>1. 订单与佣金参数</h4>
          <label class="field">
            <span>商品实付金额（元）</span>
            <input v-model.number="orderPriceYuan" type="number" min="0.01" step="0.01" />
          </label>
          <label class="field">
            <span>联盟结算佣金率（%）</span>
            <input v-model.number="commissionRate" type="number" min="0.5" max="80" step="0.5" />
          </label>
          <label class="field">
            <span>上级推广员分账比例（占佣金 %）</span>
            <input v-model.number="promoterShareRate" type="number" min="0" max="50" step="1" />
          </label>
          <label class="field">
            <span>返利兑换 Token 参考汇率（Token / 元）</span>
            <input v-model.number="tokenPerYuan" type="number" min="100" step="100" />
          </label>
        </div>

        <div class="sim-panel">
          <h4>2. 配置 6 级返利规则（勾选启用以验证命中顺序）</h4>
          <div
            v-for="(rule, idx) in rules"
            :key="rule.key"
            class="rule-row"
            :class="{ matched: matchedRule?.key === rule.key }"
          >
            <label class="rule-check">
              <input v-model="rule.enabled" type="checkbox" :disabled="idx === rules.length - 1" />
              <span class="priority-num">P{{ idx + 1 }}</span>
              <span class="rule-name">{{ rule.label }}</span>
            </label>
            <div class="rule-input">
              <input
                v-model.number="rule.rate"
                type="number"
                min="0"
                max="100"
                step="5"
                :disabled="!rule.enabled"
              />
              <span>%</span>
            </div>
            <span v-if="matchedRule?.key === rule.key" class="hit-tag">命中</span>
          </div>
        </div>
      </div>

      <div class="result-strip">
        <div class="res-box">
          <div class="res-label">联盟总佣金</div>
          <div class="res-val">¥{{ (totalCommissionCents / 100).toFixed(2) }}</div>
          <div class="res-sub">{{ totalCommissionCents }} 分（整数存储）</div>
        </div>
        <div class="res-box highlight">
          <div class="res-label">会员预计返利（{{ memberRate / 100 }}%）</div>
          <div class="res-val gold">¥{{ (memberRebateCents / 100).toFixed(2) }}</div>
          <div class="res-sub">{{ memberRebateCents }} 分 · 命中 {{ matchedRule?.label }}</div>
        </div>
        <div class="res-box">
          <div class="res-label">上级推广员分账（{{ promoterRate / 100 }}%）</div>
          <div class="res-val">¥{{ (promoterCents / 100).toFixed(2) }}</div>
          <div class="res-sub">{{ promoterCents }} 分</div>
        </div>
        <div class="res-box">
          <div class="res-label">平台净留存</div>
          <div class="res-val green">¥{{ (platformKeepCents / 100).toFixed(2) }}</div>
          <div class="res-sub">{{ platformKeepCents }} 分</div>
        </div>
        <div class="res-box">
          <div class="res-label">结算后可兑 AI Token</div>
          <div class="res-val brand">{{ estimatedTokens.toLocaleString() }}</div>
          <div class="res-sub">仅 AVAILABLE 状态可兑换</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'

const orderPriceYuan = ref(199)
const commissionRate = ref(12)
const promoterShareRate = ref(10)
const tokenPerYuan = ref(50000)

const rules = reactive([
  { key: 'member_platform', label: '会员指定平台规则', enabled: false, rate: 80 },
  { key: 'member_all', label: '会员全平台规则', enabled: false, rate: 75 },
  { key: 'level_platform', label: '会员等级指定平台', enabled: true, rate: 65 },
  { key: 'level_all', label: '会员等级全平台', enabled: true, rate: 60 },
  { key: 'platform_default', label: '平台默认返利比例', enabled: true, rate: 55 },
  { key: 'global_default', label: '全局兜底默认比例', enabled: true, rate: 50 }
])

const matchedRule = computed(() => rules.find((r) => r.enabled) ?? rules[rules.length - 1])

// 金额按分、百分比按基点换算，最后一步才向下取整，避免 1 元 × 29% 少算 1 分。
function basisPoints(rate: number) {
  return Math.round(Math.min(100, Math.max(0, Number(rate) || 0)) * 100)
}
function share(cents: number, points: number) {
  return Math.floor(cents * points / 10000)
}
const totalCommissionCents = computed(() => {
  const cents = Math.round(Math.max(0, Number(orderPriceYuan.value) || 0) * 100)
  return share(cents, basisPoints(commissionRate.value))
})
const memberRate = computed(() => basisPoints(matchedRule.value.rate))
const memberRebateCents = computed(() => share(totalCommissionCents.value, memberRate.value))
const promoterRate = computed(() =>
  Math.min(10000 - memberRate.value, basisPoints(promoterShareRate.value))
)
const promoterCents = computed(() => share(totalCommissionCents.value, promoterRate.value))

const platformKeepCents = computed(() => {
  return Math.max(0, totalCommissionCents.value - memberRebateCents.value - promoterCents.value)
})

const estimatedTokens = computed(() => {
  const rate = Math.max(0, Number(tokenPerYuan.value) || 0)
  return Math.floor(memberRebateCents.value * rate / 100)
})
</script>

<style scoped>
.header-hint {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.sim-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 18px;
  margin-bottom: 18px;
}

.sim-panel {
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  padding: 16px;
  background: var(--vp-c-bg);
}

.sim-panel h4 {
  margin: 0 0 12px;
  font-size: 14px;
  color: var(--vp-c-text-1);
}

.field {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.field input {
  width: 110px;
  padding: 5px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  text-align: right;
  font-weight: 600;
}

.rule-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid transparent;
  margin-bottom: 6px;
  background: var(--vp-c-bg-soft);
  font-size: 12.5px;
}

.rule-row.matched {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.rule-check {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  flex: 1;
}

.priority-num {
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
}

.rule-input {
  display: flex;
  align-items: center;
  gap: 3px;
}

.rule-input input {
  width: 56px;
  padding: 3px 6px;
  border-radius: 5px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  text-align: right;
}

.hit-tag {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--vp-c-brand-1);
  color: #fff;
}

.result-strip {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
}

.res-box {
  padding: 14px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
}

.res-box.highlight {
  border-color: var(--cps-gold-bright);
  background: var(--cps-gold-soft);
}

.res-label {
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.res-val {
  font-size: 20px;
  font-weight: 800;
  margin: 4px 0;
  color: var(--vp-c-text-1);
}

.res-val.gold {
  color: var(--cps-gold);
}
.res-val.green {
  color: var(--cps-green);
}
.res-val.brand {
  color: var(--vp-c-brand-1);
}

.res-sub {
  font-size: 11px;
  color: var(--vp-c-text-3);
}
</style>
