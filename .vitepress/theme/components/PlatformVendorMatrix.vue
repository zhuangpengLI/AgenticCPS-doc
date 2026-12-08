<template>
  <div id="platform-matrix" class="cps-tool-card">
    <div class="cps-tool-header">
      <div class="cps-tool-title">
        <span>🔌 8 大平台 × 5 大供应商能力与资质选型矩阵</span>
        <span class="cps-tool-badge">交互选型工具</span>
      </div>
      <div class="controls-right">
        <input
          v-model="keyword"
          type="text"
          placeholder="搜索平台、供应商、SDK 或能力..."
          class="matrix-search"
        />
      </div>
    </div>

    <div class="cps-tool-body">
      <div class="filter-bar">
        <div class="filter-group">
          <span class="filter-label">通道类型：</span>
          <button
            v-for="t in channelTypes"
            :key="t.key"
            class="chip"
            :class="{ active: channelType === t.key }"
            @click="channelType = t.key"
          >
            {{ t.label }}
          </button>
        </div>
        <div class="filter-group">
          <span class="filter-label">准入门槛：</span>
          <button
            v-for="g in gateFilters"
            :key="g.key"
            class="chip"
            :class="{ active: gateFilter === g.key }"
            @click="gateFilter = g.key"
          >
            {{ g.label }}
          </button>
        </div>
      </div>

      <div class="quick-preset">
        <span>💡 一键套用场景方案：</span>
        <button class="preset-btn" @click="applyPreset('solo')">一人公司零门槛起步</button>
        <button class="preset-btn" @click="applyPreset('growth')">成长期官方直连</button>
        <button class="preset-btn" @click="applyPreset('reset')">显示全部 (13 通道)</button>
      </div>

      <div class="table-wrap">
        <table class="m-table">
          <thead>
            <tr>
              <th>平台 / 供应商</th>
              <th>标识</th>
              <th>通道类型</th>
              <th>准入门槛</th>
              <th>核心支持能力</th>
              <th>适用建议</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in filteredRows" :key="row.id">
              <td>
                <div class="row-title">{{ row.name }}</div>
                <div class="row-sub">{{ row.coverage }}</div>
              </td>
              <td><code>{{ row.code }}</code></td>
              <td>
                <span class="type-pill" :class="row.type">{{ row.typeLabel }}</span>
              </td>
              <td>
                <span class="gate-pill" :class="row.gate">{{ row.gateLabel }}</span>
              </td>
              <td class="cap-cell">{{ row.capabilities }}</td>
              <td class="tip-cell">{{ row.advice }}</td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="6" class="empty-row">未匹配到符合条件的通道，请调整筛选条件。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="matrix-footnote">
        注：<code>miaoyouquan</code>（喵有卷）与 <code>shihuizhu</code>（实惠猪）目前仅在枚举中预留，暂未实现客户端；同程旅行由聚推客（<code>jutuike</code>）活动通道聚合覆盖。
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface ChannelRow {
  id: string
  name: string
  coverage: string
  code: string
  type: 'official' | 'aggregator'
  typeLabel: string
  gate: 'low' | 'medium' | 'high'
  gateLabel: string
  capabilities: string
  advice: string
  soloPick?: boolean
}

const keyword = ref('')
const channelType = ref<'all' | 'official' | 'aggregator'>('all')
const gateFilter = ref<'all' | 'low' | 'medium' | 'high'>('all')
const onlySoloPick = ref(false)

const channelTypes = [
  { key: 'all' as const, label: '全部通道 (13)' },
  { key: 'aggregator' as const, label: '第三方聚合 (5)' },
  { key: 'official' as const, label: '官方直连 (8)' }
]

const gateFilters = [
  { key: 'all' as const, label: '全部门槛' },
  { key: 'low' as const, label: '🟢 零/低门槛' },
  { key: 'medium' as const, label: '🟡 需备案/流量' },
  { key: 'high' as const, label: '🔴 需保证金/软著' }
]

const rows: ChannelRow[] = [
  {
    id: 'dtk',
    name: '大淘客开放平台',
    coverage: '淘宝 / 京东 / 拼多多',
    code: 'dataoke',
    type: 'aggregator',
    typeLabel: '聚合代理',
    gate: 'low',
    gateLabel: '🟢 零门槛',
    capabilities: '淘宝超选库/热搜/联想/查券/高效转链/活动/订单；京东与拼多多搜索/转链/订单',
    advice: '个人与一人公司冷启动首选，免软著免保证金，配合 RID/SID 完成归因。',
    soloPick: true
  },
  {
    id: 'hdk',
    name: '好单库开放平台',
    coverage: '淘/京/拼/唯/闪购 + 多平台活动',
    code: 'haodanku',
    type: 'aggregator',
    typeLabel: '聚合代理',
    gate: 'low',
    gateLabel: '🟢 低门槛',
    capabilities: '全网搜券比价、转链、游标分页订单、外部历史参考、多平台活动与闪购转链',
    advice: '与大淘客互为主备容灾，补齐唯品会与外部历史价格参考。',
    soloPick: true
  },
  {
    id: 'ddx',
    name: '订单侠开放平台',
    coverage: '淘宝 / 京东 / 拼多多 / 唯品会',
    code: 'dingdanxia',
    type: 'aggregator',
    typeLabel: '聚合代理',
    gate: 'low',
    gateLabel: '🟢 低门槛',
    capabilities: '四平台统一商品搜索、口令/链接内容解析、推广转链、订单查询与连接自检',
    advice: '适合四平台统一解析与主备热切换兜底通道。',
    soloPick: true
  },
  {
    id: 'jtk',
    name: '聚推客联盟',
    coverage: '美团/饿了么/滴滴/同程/票务/充值',
    code: 'jutuike',
    type: 'aggregator',
    typeLabel: '聚合代理',
    gate: 'low',
    gateLabel: '🟢 零门槛',
    capabilities: '一站式 CPS/CPA 活动列表拉取、一键活动转链（SID 归因）、统一订单同步',
    advice: '本地生活、外卖打车、电影票与同程出行变现最快通道。',
    soloPick: true
  },
  {
    id: 'csj',
    name: '抖音穿山甲电商联盟',
    coverage: '抖音精选联盟',
    code: 'csj',
    type: 'aggregator',
    typeLabel: '官方聚合',
    gate: 'medium',
    gateLabel: '🟡 流量分级',
    capabilities: '抖音商品检索、高佣转链、28733 协议订单明细与官方活动接口',
    advice: '比直接申请百应抖客门槛低，搜索与转链需媒体备案/流量达标。'
  },
  {
    id: 'tb',
    name: '淘宝联盟官方 (TOP)',
    coverage: '淘宝 / 天猫',
    code: 'official:taobao',
    type: 'official',
    typeLabel: '官方直连',
    gate: 'medium',
    gateLabel: '🟡 媒体备案/权限包',
    capabilities: '物料搜索、淘口令、高佣转链、官方活动拉取、增量订单、RID/SID 归因',
    advice: '个人无高阶权限包时先用大淘客/好单库，成长期再切换官方直连。'
  },
  {
    id: 'jd',
    name: '京东联盟官方 (JOS)',
    coverage: '京东商城',
    code: 'official:jd',
    type: 'official',
    typeLabel: '官方直连',
    gate: 'medium',
    gateLabel: '🟡 ICP 备案/媒体审核',
    capabilities: '京粉/猜你喜欢/查券、三模式转链、官方活动、礼金+明细订单、远程 PID',
    advice: '官方能力最全，推荐成长期优先切为官方直连。'
  },
  {
    id: 'vip',
    name: '唯品会官方 (VOP 2.0)',
    coverage: '唯品会品牌特卖',
    code: 'official:vip',
    type: 'official',
    typeLabel: '官方直连',
    gate: 'low',
    gateLabel: '🟢 个人/企业免保',
    capabilities: '品牌特卖商品检索、高佣转链、实时订单同步与售后退款追踪',
    advice: '无硬性软著或保证金要求，可直接内置 VOP 2.0 SDK 直连。',
    soloPick: true
  },
  {
    id: 'pdd',
    name: '拼多多官方 (多多客 DDK)',
    coverage: '拼多多',
    code: 'official:pdd',
    type: 'official',
    typeLabel: '官方直连',
    gate: 'high',
    gateLabel: '🔴 需营业执照+保证金',
    capabilities: '多多客商品搜索、推广转链、增量订单同步',
    advice: '前期建议走大淘客/好单库/订单侠免保证金跑通。'
  },
  {
    id: 'dy',
    name: '抖音百应 / 抖客官方',
    coverage: '抖音电商',
    code: 'official:douyin',
    type: 'official',
    typeLabel: '官方直连',
    gate: 'high',
    gateLabel: '🔴 企业法人+软著+ICP',
    capabilities: '精选联盟商品检索、高佣转链/口令、订单同步',
    advice: '准入门槛最高，中小型团队建议优先通过穿山甲 (csj) 切入。'
  },
  {
    id: 'mt',
    name: '美团联盟官方 (Shepherd)',
    coverage: '外卖 / 闪购 / 到店',
    code: 'official:meituan',
    type: 'official',
    typeLabel: '官方直连',
    gate: 'high',
    gateLabel: '🔴 企业资质+媒体合规',
    capabilities: '外卖/闪购/到店选品、自动化转链、小程序唤起、订单同步',
    advice: '前期可用聚推客或好单库活动过渡，企业主体具备后直连。'
  },
  {
    id: 'eleme',
    name: '淘宝闪购官方 (TOP)',
    coverage: '淘宝闪购 / 饿了么本地生活',
    code: 'official:eleme',
    type: 'official',
    typeLabel: '官方直连',
    gate: 'medium',
    gateLabel: '🟡 淘宝联盟应用权限',
    capabilities: '官方活动拉取与转链、商户选品、分销订单与 SID 归因',
    advice: '支持官方直连与好单库容灾备份。'
  },
  {
    id: 'didi',
    name: '滴滴出行官方 (DUnion SDK)',
    coverage: '打车 / 加油 / 代驾',
    code: 'official:didi',
    type: 'official',
    typeLabel: '官方直连',
    gate: 'low',
    gateLabel: '🟢 仓内加固 SDK',
    capabilities: '活动素材拉取、H5/小程序路径/海报转链、订单同步与后台归因诊断',
    advice: '内置 qiji-module-cps-sdk-dunion；不支持通用商品搜索，全平台搜索自动跳过。'
  }
]

function applyPreset(preset: 'solo' | 'growth' | 'reset') {
  keyword.value = ''
  if (preset === 'solo') {
    channelType.value = 'all'
    gateFilter.value = 'low'
    onlySoloPick.value = true
  } else if (preset === 'growth') {
    channelType.value = 'official'
    gateFilter.value = 'all'
    onlySoloPick.value = false
  } else {
    channelType.value = 'all'
    gateFilter.value = 'all'
    onlySoloPick.value = false
  }
}

const filteredRows = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return rows.filter((r) => {
    if (onlySoloPick.value && !r.soloPick) return false
    if (channelType.value !== 'all' && r.type !== channelType.value) return false
    if (gateFilter.value !== 'all' && r.gate !== gateFilter.value) return false
    if (!kw) return true
    return `${r.name} ${r.coverage} ${r.code} ${r.capabilities} ${r.advice}`
      .toLowerCase()
      .includes(kw)
  })
})
</script>

<style scoped>
.matrix-search {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  width: 240px;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  margin-bottom: 14px;
}

.filter-group {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.filter-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.chip {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.18s;
}

.chip.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
  font-weight: 600;
}

.quick-preset {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--vp-c-bg-alt);
  margin-bottom: 16px;
  font-size: 12.5px;
  color: var(--vp-c-text-2);
}

.preset-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.table-wrap {
  overflow-x: auto;
}

.m-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  margin: 0 !important;
}

.row-title {
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.row-sub {
  font-size: 11.5px;
  color: var(--vp-c-text-3);
  margin-top: 2px;
}

.type-pill,
.gate-pill {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  white-space: nowrap;
}

.type-pill.aggregator {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.type-pill.official {
  background: var(--cps-gold-soft);
  color: var(--cps-gold);
}

.gate-pill.low {
  background: var(--cps-green-soft);
  color: var(--cps-green);
}

.gate-pill.medium {
  background: var(--cps-gold-soft);
  color: var(--cps-gold);
}

.gate-pill.high {
  background: var(--cps-red-soft);
  color: var(--cps-red);
}

.cap-cell,
.tip-cell {
  min-width: 180px;
  line-height: 1.5;
}

.empty-row {
  text-align: center;
  color: var(--vp-c-text-3);
  padding: 24px !important;
}

.matrix-footnote {
  margin-top: 12px;
  font-size: 12px;
  color: var(--vp-c-text-3);
}
</style>
