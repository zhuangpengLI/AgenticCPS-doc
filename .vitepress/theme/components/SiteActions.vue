<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import { pageUrl } from '../../navigation'
import Icon from './home/Icon.vue'
defineProps<{ rail?: boolean }>()
const popup = ref<HTMLDialogElement>()
const demo = pageUrl('/community/showcase')
const trial = pageUrl('/community/creator-program')
function toTop() {
  window.scrollTo(0, 0)
}
</script>
<template>
  <aside v-if="rail" class="site-rail" aria-label="快捷操作">
    <a :href="demo" title="在线体验" aria-label="在线体验"><Icon name="screen" /></a>
    <button title="微信咨询" aria-label="微信咨询" @click="popup?.showModal()"><Icon name="chat" /></button>
    <a :href="trial" title="免费试用" aria-label="免费试用"><Icon name="gift" /></a>
    <button title="返回顶部" aria-label="返回顶部" @click="toTop"><Icon name="up" /></button>
    <dialog ref="popup" aria-label="微信咨询" @click.self="popup?.close()">
      <strong>微信咨询</strong>
      <button aria-label="关闭" @click="popup?.close()"><Icon name="close" /></button>
      <img :src="withBase('/img/community/wechat-owner.png')" alt="项目负责人微信二维码" width="214" />
    </dialog>
  </aside>
  <div v-else class="nav-actions">
    <a :href="demo">在线体验</a><a :href="trial">免费试用</a>
    <a :href="pageUrl('/pricing#contact-sales')">微信咨询</a>
  </div>
</template>
