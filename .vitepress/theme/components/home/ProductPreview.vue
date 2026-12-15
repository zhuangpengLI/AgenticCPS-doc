<script setup lang="ts">
import { ref, computed } from 'vue'
import { shot, clients, features } from './catalog'
import { SITE_META } from '../../../site-meta'
import { pageUrl } from '../../../navigation'
import Icon from './Icon.vue'
const props = defineProps<{ mode: 'clients' | 'features' }>()
const emit = defineEmits<{ preview: [src: string, title: string]; play: [] }>()
const groups = [...new Set(features.map((item) => item[0]))]
const current = ref(0)
const selected = computed(() => (props.mode === 'clients' ? clients[current.value] : features[current.value]))
const image = computed(() => selected.value[props.mode === 'clients' ? 1 : 4])
const caption = computed(() => selected.value[props.mode === 'clients' ? 2 : 5])
</script>
<template>
  <div class="switches">
    <button
      v-for="(label, i) in mode === 'clients' ? clients.map((c) => c[0]) : groups"
      :key="label"
      :aria-pressed="label === selected[0]"
      @click="current = mode === 'clients' ? i : features.findIndex((f) => f[0] === label)"
    >
      {{ label }}
    </button>
  </div>
  <div class="showroom" :class="mode">
    <div v-if="mode === 'features'" class="feature-options">
      <template v-for="(item, i) in features" :key="item[1]">
        <button v-if="item[0] === selected[0]" :aria-pressed="current === i" @click="current = i">
          <strong>{{ item[1] }}<Icon name="arrow" /></strong>
          <span v-if="current === i">{{ item[2] }}{{ item[3] }}</span>
        </button>
      </template>
      <a class="go" :href="pageUrl(selected[6])">查看操作说明 <Icon name="arrow" /></a>
    </div>
    <div class="stage">
      <button
        v-if="image"
        class="picture"
        :aria-label="'放大' + caption"
        @click="emit('preview', shot(image), caption)"
      >
        <img loading="lazy" :src="shot(image)" :alt="caption" />
        <span><Icon name="zoom" /> {{ caption }}</span>
      </button>
      <div v-else class="empty-shot">
        <Icon :name="mode === 'clients' ? 'screen' : 'link'" /><strong>{{
          mode === 'clients' ? caption : '任务发布 → 跟踪链接 → 事件回传 → 转化分析'
        }}</strong>
        <a class="go" :href="pageUrl(mode === 'clients' ? selected[3] : '/developer/cpx')"
          >{{ mode === 'clients' ? '查看移动管理端启动步骤' : '查看 CPX 事件示例' }} <Icon name="arrow"
        /></a>
      </div>
    </div>
    <div class="client-copy" v-if="mode === 'clients'">
      <h3>{{ selected[0] }}</h3>
      <p v-if="image">{{ caption }}</p>
      <template v-if="image">
        <p>
          {{
            image.startsWith('mobile-') ? '手机浏览器可直接查看首页。' : '管理后台需登录。'
          }}演示时请使用测试数据。
        </p>
        <a
          :href="image.startsWith('mobile-') ? SITE_META.demo.h5Url : SITE_META.demo.adminUrl"
          class="action solid"
          target="_blank"
          rel="noopener noreferrer"
          >在线体验 <Icon name="arrow"
        /></a>
      </template>
      <p v-else>移动管理端与会员商城分别部署，实际可用菜单取决于账号权限。</p>
      <button class="go" @click="emit('play')"><Icon name="play" /> 播放产品导览</button>
    </div>
  </div>
</template>
