<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { traffic } from '../../traffic'
import { pageUrl } from '../../navigation'

const { page } = useData()
const props = defineProps<{ playlist?: boolean }>()
const selected = ref(0)
const slug = computed(() => page.value.relativePath.replace(/^blog\/|\.md$/g, ''))
const current = computed(() =>
  props.playlist
    ? traffic[selected.value]
    : traffic.find(
        (item) =>
          item.slug === slug.value || item.chapters.some((chapter) => chapter.article === slug.value)
      )
)
const time = (seconds: number) =>
  [Math.floor(seconds / 60), Math.floor(seconds % 60)]
    .map((part) => String(part).padStart(2, '0'))
    .join(':')
const media = computed(() => withBase('/media/traffic/' + current.value?.slug))
const player = ref<HTMLVideoElement>()
async function playLesson(index: number, start = 0) {
  selected.value = index
  await nextTick()
  const video = player.value
  if (!video) return
  video.currentTime = start
  video.scrollIntoView({ block: 'center' })
  video.focus({ preventScroll: true })
  // Browsers that restrict scripted playback still show native controls.
  await video.play().catch(() => {})
}
</script>

<template>
  <div v-if="current" class="lessons" :class="{ playlist }">
    <div class="screen">
      <video
        ref="player"
        :key="media"
        :src="media + '.mp4'"
        :poster="media + '.jpg'"
        :aria-label="current.topic + '，' + current.title"
        controls
        playsinline
        preload="none"
        width="1080"
        height="1920"
      >
        <track kind="captions" srclang="zh" label="中文" :src="media + '.vtt'" />
      </video>
      <div class="notes">
        <span>第 {{ current.number }} 集　/　{{ current.topic }}　·　{{ current.duration }}</span>
        <strong v-if="playlist || current.slug !== slug">{{ current.title }}</strong>
        <p>{{ current.summary }}</p>
        <div class="chapters" role="group" aria-label="跳到视频章节">
          <button
            v-for="chapter in current.chapters"
            :key="chapter.article"
            type="button"
            :class="{ related: slug === chapter.article }"
            @click="playLesson(selected, chapter.start)"
          >
            <span>▶ {{ time(chapter.start) }}</span> {{ chapter.label }}
          </button>
        </div>
        <a v-if="playlist || current.slug !== slug" :href="pageUrl(current.path)">读本集文章 →</a>
        <a v-else :href="pageUrl('/blog/')">查看全部三集 →</a>
        <div class="files">
          <a :href="media + '.mp4'" download>下载视频</a>
          <a :href="media + '.vtt'" download>中文字幕</a>
        </div>
      </div>
    </div>
    <ol v-if="playlist" aria-label="三集视频与配套文章">
      <li v-for="(item, i) in traffic" :key="item.path" :class="{ active: i === selected }">
        <button
          type="button"
          :aria-label="'播放第' + item.number + '集'"
          :aria-pressed="i === selected"
          @click="playLesson(i)"
        >
          <span aria-hidden="true">▶</span> {{ item.number }} {{ item.topic }}
        </button>
        <a :href="pageUrl(item.path)">{{ item.title }}</a>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.lessons {
  margin: 24px 0 32px;
}
.screen {
  display: flex;
  gap: clamp(16px, 3vw, 32px);
  align-items: center;
  padding: 18px;
  background: var(--vp-c-bg-soft);
  border-radius: 18px;
}
video {
  flex: none;
  display: block;
  width: min(40%, 205px);
  height: auto;
  aspect-ratio: 9 / 16;
  background: #071825;
  border-radius: 11px;
}
.notes {
  max-width: 400px;
}
.notes span,
.files a {
  color: var(--vp-c-text-2);
  font-size: 13px;
}
.notes strong {
  display: block;
  font-size: clamp(21px, 2.1vw, 29px);
  line-height: 1.45;
  margin-top: 12px;
  text-wrap: balance;
}
.notes p {
  line-height: 1.75;
  margin: 12px 0 18px;
  text-wrap: pretty;
}
.notes > a {
  font-size: 15px;
  font-weight: 600;
}
.chapters {
  display: grid;
  gap: 3px;
  margin-bottom: 14px;
}
.chapters button {
  text-align: left;
  padding: 5px 0;
  font-size: 14px;
  line-height: 1.5;
}
.chapters span {
  color: var(--vp-c-brand-1);
  font-variant-numeric: tabular-nums;
  margin-right: 7px;
}
.chapters button:hover,
.chapters .related {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}
.files {
  display: flex;
  flex-wrap: wrap;
  gap: 0 16px;
  margin-top: 18px;
}
.playlist .screen {
  padding: 22px 5%;
  justify-content: center;
}
.playlist video {
  width: min(40%, 228px);
}
.lessons ol {
  margin: 22px 0;
  list-style: none;
  padding: 0;
}
.lessons li {
  display: grid;
  grid-template-columns: 172px 1fr;
  align-items: center;
  border-bottom: 1px solid var(--vp-c-divider);
  margin: 0;
  padding: 14px 6px;
}
li a {
  color: var(--vp-c-text-1);
  font-weight: 600;
  text-decoration: none;
}
li button {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 14px;
  line-height: 26px;
  color: var(--vp-c-text-2);
}
li button span {
  font-size: 11px;
  width: 26px;
  border-radius: 50%;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
li.active button span,
li button:hover span {
  background: var(--vp-c-brand-3);
  color: white;
}
li.active button,
li a:hover,
.files a:hover {
  color: var(--vp-c-brand-1);
}
@media (max-width: 600px) {
  .screen,
  .playlist .screen {
    flex-direction: column;
    padding: 18px;
  }
  video,
  .playlist video {
    width: min(100%, 240px);
  }
  .notes {
    width: 100%;
  }
  .notes p {
    margin: 6px 0 10px;
    font-size: 15px;
  }
  .files {
    margin-top: 8px;
  }
  .lessons li {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
</style>
