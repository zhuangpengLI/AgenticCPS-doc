<template>
  <div v-if="shouldShow" class="community-support-wrapper">
    <div class="support-header">
      <div class="header-left">
        <span class="header-icon"><Icon name="chat" /></span>
        <div>
          <h3 class="support-title">开发者交流与技术支持</h3>
          <p class="support-tip">扫码交流部署、运营或定制需求。提交问题时，请先移除密钥和个人信息。</p>
        </div>
      </div>
    </div>

    <div class="community-grid">
      <div
        class="community-card"
        role="button"
        tabindex="0"
        :aria-expanded="activeQr === 'group'"
        @keydown.enter.prevent="toggleQr('group')"
        @keydown.space.prevent="toggleQr('group')"
        @keydown.esc="activeQr = null"
        @pointerenter="hoverQr($event, 'group')"
        @pointerleave="hoverQr($event, null)"
        @blur="activeQr = null"
        @click="toggleQr('group')"
      >
        <div class="card-icon green"><Icon name="user" /></div>
        <div class="card-info">
          <div class="card-title">微信技术交流群</div>
          <div class="card-desc">部署答疑 · 实时动态</div>
        </div>
        <span class="qr-trigger">扫码进群</span>
        <transition name="fade">
          <div v-if="activeQr === 'group'" class="qr-popover">
            <img :src="withBase('/img/community/wechat-group.jpg')" alt="微信技术交流群" class="qr-img" />
            <div class="qr-caption">微信扫码加入交流群</div>
          </div>
        </transition>
      </div>

      <div
        class="community-card"
        role="button"
        tabindex="0"
        :aria-expanded="activeQr === 'zsxq'"
        @keydown.enter.prevent="toggleQr('zsxq')"
        @keydown.space.prevent="toggleQr('zsxq')"
        @keydown.esc="activeQr = null"
        @pointerenter="hoverQr($event, 'zsxq')"
        @pointerleave="hoverQr($event, null)"
        @blur="activeQr = null"
        @click="toggleQr('zsxq')"
      >
        <div class="card-icon gold"><Icon name="spark" /></div>
        <div class="card-info">
          <div class="card-title">知识星球精品社区</div>
          <div class="card-desc">深度源码 · Vibe 实战</div>
        </div>
        <span class="qr-trigger">扫码加入</span>
        <transition name="fade">
          <div v-if="activeQr === 'zsxq'" class="qr-popover">
            <img :src="withBase('/img/community/zsxq.jpg')" alt="AgenticCPS 知识星球" class="qr-img" />
            <div class="qr-caption">微信扫码加入知识星球</div>
          </div>
        </transition>
      </div>

      <div
        class="community-card"
        role="button"
        tabindex="0"
        :aria-expanded="activeQr === 'owner'"
        @keydown.enter.prevent="toggleQr('owner')"
        @keydown.space.prevent="toggleQr('owner')"
        @keydown.esc="activeQr = null"
        @pointerenter="hoverQr($event, 'owner')"
        @pointerleave="hoverQr($event, null)"
        @blur="activeQr = null"
        @click="toggleQr('owner')"
      >
        <div class="card-icon brand"><Icon name="chat" /></div>
        <div class="card-info">
          <div class="card-title">添加群主微信</div>
          <div class="card-desc">进群 / 广告合作 / 定制</div>
        </div>
        <span class="qr-trigger">查看微信</span>
        <transition name="fade">
          <div v-if="activeQr === 'owner'" class="qr-popover">
            <img :src="withBase('/img/community/wechat-owner.png')" alt="群主微信二维码" class="qr-img" />
            <div class="qr-caption">备注：进技术交流群 / 广告合作</div>
          </div>
        </transition>
      </div>

      <a
        :href="SITE_META.repos.githubIssues"
        target="_blank"
        rel="noopener noreferrer"
        class="community-card link-card"
      >
        <div class="card-icon dark"><Icon name="code" /></div>
        <div class="card-info">
          <div class="card-title">GitHub Issues</div>
          <div class="card-desc">缺陷反馈 · 功能悬赏</div>
        </div>
        <span class="link-arrow">直达 →</span>
      </a>

      <a
        :href="SITE_META.repos.giteeIssues"
        target="_blank"
        rel="noopener noreferrer"
        class="community-card link-card"
      >
        <div class="card-icon red"><Icon name="link" /></div>
        <div class="card-info">
          <div class="card-title">Gitee 国内镜像</div>
          <div class="card-desc">高速访问 · 提交反馈</div>
        </div>
        <span class="link-arrow">直达 →</span>
      </a>
    </div>

    <div v-if="isGiscusReady" class="discussions-section">
      <div class="section-header" @click="showDiscussions = !showDiscussions">
        <div class="section-title">
          <span>页面即时评论 (GitHub Discussions / Giscus)</span>
        </div>
        <button class="toggle-btn" type="button">
          {{ showDiscussions ? '收起 ▲' : '展开 ▼' }}
        </button>
      </div>
      <div v-show="showDiscussions" class="section-content">
        <div ref="giscusContainer" class="giscus-mount" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Icon from './home/Icon.vue'
import { ref, computed, watch } from 'vue'
import { useRoute, useData, withBase } from 'vitepress'
import { SITE_META } from '../../site-meta'

const route = useRoute()
const { isDark } = useData()

const activeQr = ref<string | null>(null)
const showDiscussions = ref(false)
const giscusContainer = ref<HTMLElement | null>(null)

const shouldShow = computed(() => {
  const homePath = withBase('/')
  const homeIndex = withBase('/index.html')
  return (
    route.path !== homePath && route.path !== homeIndex && route.path !== '/' && route.path !== '/index.html'
  )
})
const isGiscusReady = computed(() => Boolean(SITE_META.giscus.repoId && SITE_META.giscus.categoryId))

function hoverQr(event: PointerEvent, key: string | null) {
  if (event.pointerType === 'mouse') activeQr.value = key
}

function toggleQr(key: string) {
  activeQr.value = activeQr.value === key ? null : key
}

function mountGiscus() {
  if (!isGiscusReady.value || !giscusContainer.value || typeof document === 'undefined') return
  giscusContainer.value.innerHTML = ''
  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.async = true
  script.crossOrigin = 'anonymous'
  script.setAttribute('data-repo', SITE_META.giscus.repo)
  script.setAttribute('data-repo-id', SITE_META.giscus.repoId)
  script.setAttribute('data-category', SITE_META.giscus.category)
  script.setAttribute('data-category-id', SITE_META.giscus.categoryId)
  script.setAttribute('data-mapping', 'pathname')
  script.setAttribute('data-reactions-enabled', '1')
  script.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
  script.setAttribute('data-lang', 'zh-CN')
  giscusContainer.value.appendChild(script)
}

watch([showDiscussions, () => route.path, isDark], ([open]) => {
  if (open && isGiscusReady.value) {
    setTimeout(mountGiscus, 60)
  }
})
</script>

<style scoped>
.community-support-wrapper {
  margin-top: 44px;
  padding-top: 28px;
  border-top: 1px solid var(--vp-c-border);
}

.support-header {
  margin-bottom: 16px;
}

.header-left {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.header-icon {
  font-size: 24px;
  line-height: 1.2;
}

.support-title {
  margin: 0 0 4px;
  font-size: 16px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.support-tip {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.community-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(215px, 1fr));
  gap: 12px;
}

.community-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  cursor: pointer;
  text-decoration: none;
  color: inherit;
  transition:
    border-color 0.2s,
    transform 0.2s;
}

.community-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.card-icon {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  flex-shrink: 0;
}

.card-icon.green {
  background: var(--cps-green-soft);
}
.card-icon.gold {
  background: var(--cps-gold-soft);
}
.card-icon.brand {
  background: var(--vp-c-brand-soft);
}
.card-icon.dark {
  background: var(--vp-c-bg-alt);
}
.card-icon.red {
  background: var(--cps-red-soft);
}

.card-info {
  flex: 1;
  min-width: 0;
}

.card-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.card-desc {
  font-size: 11.5px;
  color: var(--vp-c-text-3);
  margin-top: 2px;
}

.qr-trigger,
.link-arrow {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  white-space: nowrap;
}

.qr-popover {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 40;
  padding: 12px;
  border-radius: 12px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-brand-1);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.22);
  text-align: center;
  width: 176px;
}

.qr-img {
  width: 150px;
  height: 150px;
  object-fit: contain;
  border-radius: 6px;
  display: block;
  margin: 0 auto;
}

.qr-caption {
  margin-top: 6px;
  font-size: 11.5px;
  color: var(--vp-c-text-2);
}

.discussions-section {
  margin-top: 16px;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 11px 16px;
  cursor: pointer;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
}

.toggle-btn {
  font-size: 12px;
  color: var(--vp-c-text-2);
  background: transparent;
  border: none;
  cursor: pointer;
}

.section-content {
  padding: 0 16px 14px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
