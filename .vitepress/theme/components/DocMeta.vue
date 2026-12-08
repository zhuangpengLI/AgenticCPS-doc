<template>
  <div v-if="shouldShow" class="doc-meta-container">
    <div class="meta-item">
      <span class="icon">📝</span>
      <span>全文字数: <b>{{ wordCount }}</b> 字</span>
    </div>
    <div class="meta-divider">·</div>
    <div class="meta-item">
      <span class="icon">⏱️</span>
      <span>预计阅读: <b>{{ readingTime }}</b> 分钟</span>
    </div>
    <div class="meta-divider">·</div>
    <div class="meta-item">
      <span class="icon">🏷️</span>
      <span class="section-badge">{{ sectionLabel }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useData } from 'vitepress'

const route = useRoute()
const { site } = useData()
const wordCount = ref(0)

const normalizedPath = computed(() => {
  const base = site.value.base || '/'
  if (base !== '/' && route.path.startsWith(base)) {
    return '/' + route.path.slice(base.length)
  }
  return route.path
})

const shouldShow = computed(() => {
  return normalizedPath.value !== '/' && normalizedPath.value !== '/index.html'
})

const sectionLabel = computed(() => {
  const p = normalizedPath.value
  if (p.startsWith('/guide/')) return '新手入门与架构'
  if (p.startsWith('/features/')) return '核心业务与资金安全'
  if (p.startsWith('/platforms/')) return '平台与供应商接入'
  if (p.startsWith('/ai/')) return 'Spring AI 与 MCP'
  if (p.startsWith('/cases/')) return '落地场景与生态闭环'
  if (p.startsWith('/deploy/')) return '部署运维与排错'
  if (p.startsWith('/community/')) return '宣传推广与商业生态'
  return 'AgenticCPS 官方文档'
})

const readingTime = computed(() => {
  return Math.max(1, Math.ceil(wordCount.value / 380))
})

function updateCount() {
  if (typeof window === 'undefined') return
  setTimeout(() => {
    const docElement = document.querySelector('.vp-doc')
    if (docElement) {
      const text = docElement.textContent || ''
      wordCount.value = text.replace(/\s+/g, '').length
    }
  }, 80)
}

onMounted(updateCount)
watch(() => route.path, updateCount)
</script>

<style scoped>
.doc-meta-container {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12px;
  color: var(--vp-c-text-3);
  margin-top: 6px;
  margin-bottom: 22px;
  padding: 6px 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  width: fit-content;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.meta-item b {
  color: var(--vp-c-brand-1);
}

.meta-divider {
  color: var(--vp-c-border);
}

.section-badge {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
</style>
