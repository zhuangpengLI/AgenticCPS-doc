<script setup lang="ts">
import { computed, ref, watch, onMounted } from 'vue'
import { useData } from 'vitepress'
import { sectionFor, pageUrl } from '../../navigation'
defineProps<{ related?: boolean }>()
const { page } = useData()
const current = computed(() => sectionFor(page.value.relativePath))
const next = computed(() =>
  current.value?.items
    .filter((x) => x.link !== '/' + page.value.relativePath.replace(/index\.md$|\.md$/, '') && x.link !== '/guide/')
    .slice(0, 3)
)
const count = ref(0)
function measure() {
  count.value = document.querySelector('.vp-doc')?.textContent?.replace(/\s/g, '').length || 0
}
onMounted(measure)
watch(() => page.value.relativePath, measure, { flush: 'post' })
</script>
<template>
  <nav v-if="related && next?.length" class="related" aria-label="相关文档">
    <strong>相关文档</strong>
    <a v-for="p in next" :key="p.link" :href="pageUrl(p.link)">{{ p.text }} →</a>
  </nav>
  <nav v-else-if="!related" class="crumb" aria-label="面包屑">
    <a :href="pageUrl('/')">首页</a> /
    <a v-if="current && page.relativePath !== 'guide/index.md'" :href="pageUrl('/guide/')">文档中心</a>
    <span v-if="current && page.relativePath !== 'guide/index.md'">/</span>
    {{ page.relativePath === 'guide/index.md' ? '文档中心' : current?.text || page.title }}
    <small v-if="count">{{ count }} 字 · 约 {{ Math.ceil(count / 380) }} 分钟</small>
  </nav>
</template>
<style scoped>
nav {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  color: var(--vp-c-text-2);
  font-size: 13px;
}
nav a:hover,
.related a {
  color: var(--vp-c-brand-1);
}
.crumb {
  margin-bottom: 22px;
}
small {
  margin-left: auto;
  font-size: 12px;
}
.related {
  padding: 20px 0;
  margin-top: 24px;
  gap: 8px 18px;
  border-top: 1px solid var(--vp-c-divider);
}
</style>
