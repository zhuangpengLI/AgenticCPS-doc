<script setup lang="ts">
import { ref, computed } from 'vue'
import Icon from './Icon.vue'
import { pageUrl } from '../../../navigation'
const prompts = [
  [
    '送父母的电饭煲',
    '帮我找一款 200 元以内、适合送父母的电饭煲。',
    '电饭煲',
    '3 L 大按键款',
    '189',
    '4 L 预约款',
    '199',
    '两人日常用餐，我会选 3 L 款。按键大、菜单简单，容量也够用。',
    '给爸妈换个操作简单的电饭煲，按一下就能煮饭。'
  ],
  [
    '通勤降噪耳机',
    '每天坐地铁，预算 300 元，想买一副降噪耳机。',
    '耳机',
    '入耳降噪款',
    '259',
    '半入耳轻量款',
    '229',
    '优先考虑地铁噪音，建议选入耳降噪款。长时间佩戴前先确认耳塞尺寸。',
    '通勤听播客，先看看这款支持主动降噪的耳机。'
  ],
  [
    '周末露营灯',
    '周末一家人去露营，想挑一盏百元以内的灯。',
    '露营灯',
    '可调光挂灯',
    '69',
    '折叠桌灯',
    '89',
    '帐篷里建议选挂灯，亮度可调又不占桌面。出发前记得确认续航。',
    '帐篷里挂一盏暖光灯，晚饭后也能围坐聊天。'
  ]
]
const index = ref(0)
const copy = ref(false)
function selectPrompt(i: number) {
  index.value = i
  copy.value = false
}
const item = computed(() => prompts[index.value])
</script>
<template>
  <section class="band" id="ai">
    <div class="wrap assistant">
      <div>
        <div class="eyebrow"><Icon name="spark" /> AI 智能导购</div>
        <h2>从一句需求，<br />到一份选品建议</h2>
        <p>让助手理解预算和使用场景，再搜索商品、跨平台比价、筛选优惠。选好之后，还能生成一版推广文案。</p>
        <div class="choices">
          <button
            v-for="(option, i) in prompts"
            :key="option[0]"
            :aria-pressed="i === index"
            @click="selectPrompt(i)"
          >
            {{ option[0] }}
          </button>
        </div>
        <p>
          <a :href="pageUrl('/ai/capability-center')">知识库与工作流</a> ·
          <a :href="pageUrl('/ai/mcp-server')">通过 MCP 接入 Agent</a>
        </p>
      </div>
      <div class="conversation" aria-live="polite">
        <div class="chat-title">
          <strong><Icon name="spark" /> AI 联盟助手</strong><small>模拟数据 · 非实时查询</small>
        </div>
        <p class="ask">{{ item[1] }}</p>
        <small>搜索{{ item[2] }}　→　比价　→　筛选优惠</small>
        <div class="compare">
          <span
            >平台 A · {{ item[3] }} <b>¥{{ item[4] }}</b></span
          ><span
            >平台 B · {{ item[5] }} <b>¥{{ item[6] }}</b></span
          >
        </div>
        <p>{{ item[7] }}</p>
        <p v-if="copy" class="draft">推广草稿 · {{ item[8] }}</p>
        <div class="chat-actions">
          <button @click="copy = !copy">{{ copy ? '收起草稿' : '生成推广文案' }}</button
          ><a :href="pageUrl('/features/goods-and-toolbox')">去看转链步骤 →</a>
        </div>
      </div>
      <small
        >演示仅在本地切换示例。AI 对话不得操作资金。<a :href="pageUrl('/ai/security-boundaries')"
          >返利兑换 AI Token</a
        >
        需由本人在专用页面确认，部署时请排除资产写入工具。</small
      >
    </div>
  </section>
</template>
