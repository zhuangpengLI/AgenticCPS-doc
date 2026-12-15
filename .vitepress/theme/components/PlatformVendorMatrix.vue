<script setup lang="ts">
import { computed, ref } from 'vue'
import { pageUrl } from '../../navigation'
import { platforms, vendors } from '../../platforms'

const rows = [
  ...platforms.map(row => ({ ...row, type: '官方直连' })),
  ...vendors.map(row => ({ ...row, type: '第三方聚合' }))
]
const channelTypes = ['全部通道', '官方直连', '第三方聚合']
const capabilities = ['全部能力', '搜索', '活动', '转链', '查单']
const keyword = ref('')
const channel = ref(channelTypes[0])
const capability = ref(capabilities[0])
const filteredRows = computed(() => {
  const text = keyword.value.trim().toLowerCase()
  return rows.filter(row =>
    (channel.value === channelTypes[0] || row.type === channel.value) &&
    (capability.value === capabilities[0] || row.abilities.includes(capability.value)) &&
    [row.name, row.scope, row.code, row.requirements, row.abilities.join(' '), row.type]
      .join(' ').toLowerCase().includes(text)
  )
})

function reset() {
  keyword.value = ''
  channel.value = channelTypes[0]
  capability.value = capabilities[0]
}
</script>

<template>
  <section id="platform-matrix" class="cps-tool-card matrix" aria-label="平台与供应商选型">
    <div class="cps-tool-header">
      <strong>按业务选择接入通道</strong>
      <input v-model="keyword" type="search" aria-label="搜索平台或供应商"
        placeholder="搜索平台、供应商或标识" />
    </div>
    <div class="cps-tool-body">
      <div class="filters" role="group" aria-label="通道类型">
        <button v-for="type in channelTypes" :key="type" :aria-pressed="channel === type"
          @click="channel = type">{{ type }}</button>
      </div>
      <div class="filters" role="group" aria-label="业务能力">
        <button v-for="name in capabilities" :key="name" :aria-pressed="capability === name"
          @click="capability = name">{{ name }}</button>
      </div>
      <div class="summary">
        <span aria-live="polite">{{ filteredRows.length }} 项匹配</span>
        <button @click="reset">重置筛选</button>
      </div>
      <div class="note">已实现指源码中有对应调用。聚合通道列出各平台能力的合集，请按账号申请权限，逐项验证。技术适配不代表官方合作。</div>
      <div v-if="!filteredRows.length" class="empty">没有匹配的通道，试试其他关键词或重置筛选。</div>
      <article v-for="row in filteredRows" :key="row.code">
        <div>
          <a :href="pageUrl(row.link + '#' + row.anchor)">{{ row.name }} →</a>
          <small>{{ row.type }} · {{ row.code }}</small>
          <small>{{ row.scope }}</small>
        </div>
        <div>
          <div class="capabilities">已实现 · {{ row.abilities.join(' / ') }}</div>
          <div>需申请 · {{ row.requirements }}</div>
          <div>待验证 · {{ row.check }}</div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.matrix { container-type: inline-size; text-align: left; font-size: 14px; color: var(--vp-c-text-1); }
.matrix input {
  padding: 6px 12px;
  width: min(240px, 100%);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}
.matrix :is(input, button, a):focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.filters, .summary { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
.filters button {
  background: var(--vp-c-bg-alt);
  border-radius: 7px;
  color: var(--vp-c-text-2);
  padding: 6px 10px;
  line-height: 1.5;
  font-size: 13px;
}
.filters button[aria-pressed="true"], .filters button:hover {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  font-weight: 600;
}
.summary { justify-content: space-between; margin-top: 14px; font-size: 13px; }
.summary button, .matrix a { color: var(--vp-c-brand-1); font-weight: 600; }
.note, .matrix small { color: var(--vp-c-text-2); font-size: 13px; display: block; }
.note { margin-bottom: 16px; line-height: 1.7; }
.matrix article {
  display: grid;
  grid-template-columns: minmax(145px, 31%) 1fr;
  gap: 16px;
  line-height: 1.8;
  padding: 16px 0;
  border-top: 1px solid var(--vp-c-divider);
  overflow-wrap: anywhere;
}
.matrix a { font-size: 16px; text-decoration: none; }
.matrix a:hover { text-decoration: underline; }
.capabilities { font-weight: 600; }
.empty { padding: 20px 0; text-align: center; }
@container (max-width: 510px) {
  .matrix article { grid-template-columns: 1fr; gap: 6px; }
  .matrix input { width: 100%; font-size: 16px; }
  .filters button { padding-inline: 8px; }
}
</style>
