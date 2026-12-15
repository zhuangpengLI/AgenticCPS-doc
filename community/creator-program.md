---
title: 流量主扶持计划
description: AgenticCPS 首期招募 10 位流量主，免费试用一年，提供选品、转链、订单复盘指导。关注招募视频发布账号并评论 cps，优先获取试用资格。
aside: false
---

<script setup>
import { withBase } from 'vitepress'
</script>

# 流量主扶持计划

<div class="creator-invite">
  <div>
    <strong>首期招募 10 位流量主</strong>
    <p class="offer">免费试用一年</p>
    <p>流量变现扶持 + 平台使用指导</p>
    <a class="cps-btn-pill primary" href="#apply">查看报名方式 →</a>
  </div>
  <video controls playsinline preload="none" aria-label="流量主招募短片，时长 8 秒" :poster="withBase('/media/creator-program.jpg')" :src="withBase('/media/creator-program.mp4')">
    <track kind="captions" srclang="zh" label="中文" :src="withBase('/media/creator-program.vtt')" default />
  </video>
</div>

粉丝问你「这盏露营灯有链接吗？」带着这样一个真实问题来，我们陪你挑商品、生成推广链接，发布后再一起看订单。

如果你在经营短视频账号、公众号、社群、网站或小程序，无论是个人还是小团队，都可以报名。

## 怎么报名 {#apply}

**视频优先报名**　关注发布招募短视频的账号，在原视频下评论 `cps`，优先获取试用资格。请留意站内私信。本站播放器仅供观看，无法提交评论。

**普通报名**　扫描下方二维码添加项目负责人微信，备注「流量主扶持计划」，或私信招募视频发布账号「申请试用」。任选一种方式，发送以下信息即可。

<div class="creator-contact">
  <a :href="withBase('/img/community/wechat-owner.png')" target="_blank" rel="noopener noreferrer">
    <img :src="withBase('/img/community/wechat-owner.png')" alt="流量主扶持计划报名微信二维码，点击查看原图" width="156" />
  </a>
  <div>
    <strong>扫码报名 · 点击二维码可查看原图</strong>
    <p>说说你在哪儿做内容、粉丝是谁、想推荐什么。</p>
    <p>例如「我运营一个亲子露营群，群友周末常带孩子出游，最近想找一款轻便的露营灯。」</p>
  </div>
</div>

```text
我想报名 AgenticCPS 首期流量主扶持计划。
运营渠道：
主要受众：
想推荐的商品或品类：
```

请通过私信发送报名信息。无需提供账号密码、验证码或联盟密钥，也请勿在公开评论里留下手机号。

## 10 个名额如何确认

1. 每轮先邀请关注并评论 `cps` 的申请人，再邀请普通报名者。**同组先到先得**，分别按首次有效评论或首次报名消息的时间排序。重复留言只计一次。
2. 收到邀请后，请在 **24 小时内** 回复并确认参加。逾期或放弃的名额按上述顺序递补。每个运营主体限一个名额，确认满 10 位即截止。
3. 入选后，我们会告知开通时间、可用功能和指导安排。**一年试用期从实际开通当天算起**，报名和等待期间不计时。

## 我们怎么帮你做第一次推广

| 阶段 | 一起做什么 |
| --- | --- |
| 开通时 | 根据你的运营渠道，检查账号授权和推广位，熟悉搜索、查券和比价入口。 |
| 第一周 | 从一条真实提问出发，比较商品和优惠，练习[生成推广链接](/features/goods-and-toolbox)，检查落地页，写出第一条推荐。 |
| 第二周 | 查看[订单与返利状态](/features/order-and-funds-safety)，结合读者反馈复盘。还没有订单，也可以带着内容和链接来排查。 |
| 试用期内 | 遇到选品、转链、查单等操作问题，可通过报名时的联系方式咨询。 |

免费范围为本次平台试用和上述指导。可用渠道取决于实际授权，推广效果和佣金以实际成交及联盟结算为准。活动不承诺收益。如需自行部署、源码交付或独立商业授权，请查看[版本与价格方案](/pricing)。

## 试用常见问题 {#faq}

::: details 还没有联盟账号，可以先报名吗？
报名时先说明运营渠道、受众和想推荐的商品。开通时再核对账号授权与推广位，实际可用渠道以授权为准。
:::

::: details 提交报名后就可以开始免费用一年吗？
首期共 10 位，每个运营主体限一个名额。收到邀请后请在 24 小时内确认。试用期从实际开通当天起算。
:::

::: details 免费试用包含私有化部署和源码商业授权吗？
本次免费范围为平台试用与操作指导。独立部署、源码交付和商业授权请另行咨询[版本与价格](/pricing)。
:::

[返回报名方式与微信二维码](#apply) · [先体验产品](/community/showcase)

<style scoped>
.creator-invite, .creator-contact {
  display: flex;
  align-items: center;
  gap: 24px;
  margin: 24px 0;
  padding: 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
}
.creator-invite {
  justify-content: space-between;
  background: linear-gradient(125deg, var(--vp-c-brand-soft), var(--cps-gold-soft));
}
.creator-invite .offer {
  margin: 8px 0 0;
  color: var(--vp-c-brand-2);
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 750;
  line-height: 1.25;
}
.creator-invite video {
  display: block;
  width: 53%;
  aspect-ratio: 16 / 9;
  border-radius: 10px;
  background: #080d18;
}
.creator-contact a { flex: none; }
.creator-contact img { border-radius: 8px; }
.creator-contact p { margin: 6px 0 0; }
@media (max-width: 720px), (min-width: 960px) and (max-width: 1080px) {
  .creator-invite, .creator-contact { flex-direction: column; padding: 18px; gap: 16px; }
  .creator-invite { text-align: center; }
  .creator-invite video { width: 100%; }
}
</style>
