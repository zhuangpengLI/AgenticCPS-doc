<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import { SITE_META } from '../../../site-meta'
import { platforms, vendors } from '../../../platforms'
import { pageUrl as url, footerGroups } from '../../../navigation'
import { faq } from '../../../faq'
import { solutions, plans } from '../../../plans'
import { flow, shot } from './catalog'
import Icon from './Icon.vue'
import AssistantDemo from './AssistantDemo.vue'
import ProductPreview from './ProductPreview.vue'
import './home.css'

const popup = ref<HTMLDialogElement>()
const media = ref('')
const caption = ref('')
function preview(src: string, title: string) {
  media.value = src
  caption.value = title
  popup.value?.showModal()
}
const play = () => preview('video', '产品界面导览 · 24 秒')
const trial = url('/community/creator-program')
const demo = url('/community/showcase')
const quick = [
  ['体验产品', '对照实拍图，打开后台和会员商城。', '查看演示', demo],
  ['部署并接入联盟', '启动服务，验证第一个平台和推广位。', '快速部署', url('/deploy/docker-compose')],
  ['发布并核对订单', '生成推广链接，检查会员归属和返利记录。', '首次推广指南', url('/guide/operations')]
]
const marks: Record<string, string> = {
  taobao: '淘',
  jd: 'JD',
  pdd: '拼',
  vip: '唯',
  douyin: '♪',
  meituan: '美',
  eleme: '闪',
  didi: 'D'
}
</script>
<template>
  <main id="top" class="ac">
    <section class="hero">
      <div class="wrap hero-inner">
        <div class="intro">
          <div class="eyebrow"><Icon name="spark" /> AI 原生 · CPS 联盟营销系统</div>
          <h1>让一个人，也能运营<br />自己的 <em>AI 返利平台</em></h1>
          <p>
            聚合电商与生活服务平台，让 AI 帮你选品、比价。统一管理推广转链、订单归因与返利结算，支持独立部署。
          </p>
          <div class="actions">
            <a :href="demo" class="action solid">立即体验 <Icon name="arrow" /></a>
            <a :href="trial" class="action outline"><Icon name="gift" /> 免费试用</a>
          </div>
          <div class="secondary">
            <a :href="url('/deploy/docker-compose')"><Icon name="rocket" />快速部署</a>
            <a :href="SITE_META.repos.github"><Icon name="code" />查看源码</a>
            <a :href="url('/pricing')"><Icon name="tag" />版本与价格</a>
          </div>
        </div>
        <div class="scene">
          <button
            class="desktop"
            aria-label="放大后台活动中心"
            @click="preview(shot('admin-activity-center'), '活动中心')"
          >
            <span class="chrome"><i /><i /><i /><b>AgenticCPS</b></span>
            <img
              :src="shot('admin-activity-center')"
              alt="管理后台的活动筛选与推广会场"
              fetchpriority="high"
            />
          </button>
          <button class="phone" @click="preview(shot('mobile-home'), '移动商城首页')">
            <img :src="shot('mobile-home')" alt="手机端查券转链首页" />
          </button>
          <a class="mini-ai" href="#ai"
            ><span><Icon name="spark" /></span>
            <div><b>AI 导购助手</b><small>说说预算，帮你选好物</small></div>
            <Icon name="arrow"
          /></a>
          <button class="film" @click="play"><Icon name="play" /> 产品导览 <span>00:24</span></button>
        </div>
      </div>
    </section>

    <section id="platforms" class="wrap channels">
      <h2>接入主流电商与生活服务平台</h2>
      <div class="logos">
        <a v-for="p in platforms" :key="p.code" :href="url(p.link + '#' + p.anchor)" :title="p.requirements"
          ><b :class="p.anchor" aria-hidden="true">{{ marks[p.anchor] }}</b
          >{{ p.name }}</a
        >
      </div>
      <div class="vendors">
        常用聚合通道
        <a v-for="v in vendors" :key="v.code" :href="url(v.link + '#' + v.anchor)">{{ v.name }}</a>
      </div>
      <details class="matrix">
        <summary>查看直连与聚合能力矩阵</summary>
        <p>适配情况仅说明代码实现。各项能力需按通道申请权限并在实际账号验证，不代表官方合作。</p>
        <PlatformVendorMatrix />
      </details>
    </section>

    <section class="band">
      <div class="wrap block">
        <h2>一条推广链接，如何变成会员返利？</h2>
        <ol class="flow">
          <li v-for="([icon, name, desc, path], i) in flow" :key="name">
            <a :href="url(path)"
              ><Icon :name="icon" /><b>{{ i + 1 }}. {{ name }}</b
              ><small>{{ desc }}</small></a
            >
          </li>
        </ol>
        <a class="go" :href="url('/features/distributor-and-rebate#rebate-sim')"
          >试算一笔返利 <Icon name="arrow"
        /></a>
      </div>
    </section>

    <section id="products" class="wrap block">
      <h2>在一个后台，处理每天的推广工作</h2>
      <ProductPreview mode="features" @preview="preview" />
    </section>
    <AssistantDemo />
    <section id="clients" class="wrap block">
      <h2>从运营后台到会员手机</h2>
      <ProductPreview mode="clients" @preview="preview" @play="play" />
    </section>
    <section class="band" id="solutions">
      <div class="wrap block">
        <h2>从你的业务场景出发</h2>
        <div class="solutions">
          <a v-for="s in solutions" :key="s.name" :href="url(s.link)"
            ><strong>{{ s.name }} <Icon name="arrow" /></strong><span>{{ s.description }}</span></a
          >
        </div>
      </div>
    </section>

    <section class="wrap block">
      <h2>把运营权留在自己的团队</h2>
      <div class="advantages">
        <a :href="url('/guide/architecture')"
          ><Icon name="code" />
          <h3>私有部署，自主扩展</h3>
          <p>业务数据保存在自己的环境中。按需调整后台、商城与平台适配器。</p></a
        >
        <a :href="url('/platforms/overview')"
          ><Icon name="link" />
          <h3>{{ platforms.length }} 个平台接入指南</h3>
          <p>统一管理不同来源的商品与推广位，按搜索、活动和查单需求选择供应商。</p></a
        >
        <a :href="url('/ai/mcp-server#mcp-explorer')"
          ><Icon name="spark" />
          <h3>25 项 MCP 工具登记</h3>
          <p>将搜索与比价接入 AI 导购。按风险分配权限，隔离资产操作。</p></a
        >
        <a :href="url('/features/order-and-funds-safety')"
          ><Icon name="book" />
          <h3>订单与流水可追溯</h3>
          <p>按策略自动同步订单，逐笔核对归因、返利入账和售后调整。</p></a
        >
      </div>
      <div class="start">
        <h2>三步开始运营</h2>
        <div v-for="([name, desc, cta, path], i) in quick" :key="name">
          <span>0{{ i + 1 }}</span>
          <h3>{{ name }}</h3>
          <p>{{ desc }}</p>
          <a :href="path">{{ cta }} →</a>
        </div>
      </div>
    </section>
    <section id="pricing" class="band">
      <div class="wrap block">
        <h2>选择适合当前阶段的版本</h2>
        <div class="plans">
          <a
            v-for="plan in plans"
            :class="{ recommended: plan.recommended }"
            :key="plan.name"
            :href="url('/pricing')"
            ><h3>{{ plan.name }}</h3>
            <strong>{{ plan.price }}</strong>
            <p>{{ plan.description }}</p></a
          >
        </div>
        <a class="go" :href="url('/pricing')">对比版本权益与授权规则 <Icon name="arrow" /></a>
      </div>
    </section>
    <section class="wrap block">
      <div class="trial">
        <div>
          <span>流量主扶持计划 · 首期 10 位</span>
          <h2>带着粉丝的第一个问题来试用</h2>
          <p>
            面向运营社群、公众号或内容账号的个人与团队。入选后免费试用一年，获得选品、转链和订单复盘指导。
          </p>
          <a class="action outline" :href="trial + '#apply'">查看条件与报名方式 <Icon name="arrow" /></a>
          <a class="go" :href="url('/blog/')">看运营专栏 · 9 集短视频 <Icon name="arrow" /></a>
        </div>
        <video
          controls
          playsinline
          preload="none"
          aria-label="流量主招募短片"
          :poster="withBase('/media/creator-program.jpg')"
          :src="withBase('/media/creator-program.mp4')"
        >
          <track
            kind="captions"
            srclang="zh"
            label="中文"
            :src="withBase('/media/creator-program.vtt')"
            default
          />
        </video>
      </div>
      <div class="questions" id="faq">
        <h2>常见问题</h2>
        <details v-for="[q, a, path] in faq" :key="q">
          <summary>{{ q }}</summary>
          <p>{{ a }} <a :href="url(path)">详细说明 →</a></p>
        </details>
      </div>
    </section>
    <footer class="band">
      <div class="wrap">
        <div class="foot-grid">
          <div v-for="g in footerGroups" :key="g.text">
            <strong>{{ g.text }}</strong
            ><a v-for="item in g.items" :key="item.link" :href="url(item.link)">{{ item.text }}</a>
          </div>
        </div>
        <div class="copyright">
          © 2026 AgenticCPS <a href="#top">返回顶部 ↑</a
          ><a :href="url('/community/license')">开源协议与商业授权</a>
        </div>
      </div>
    </footer>
    <dialog ref="popup" :aria-label="caption" @click.self="popup?.close()" @close="media = ''">
      <div>
        <strong>{{ caption }}</strong
        ><button aria-label="关闭预览" @click="popup?.close()"><Icon name="close" /></button>
      </div>
      <video
        v-if="media === 'video'"
        controls
        playsinline
        autoplay
        :src="withBase('/media/product-tour.mp4')"
      >
        <track kind="captions" srclang="zh" label="中文" :src="withBase('/media/product-tour.vtt')" default />
      </video>
      <img v-else-if="media" :src="media" :alt="caption" />
    </dialog>
  </main>
</template>
