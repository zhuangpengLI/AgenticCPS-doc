// The original article slugs remain valid entry points to their respective chapters.
export const traffic = [
  {
    slug: 'discovery',
    topic: '选题与拍摄',
    duration: '04:52',
    title: '一只拔不出来的杯子，怎么拍成有人看的视频？',
    summary: '从小周的一句抱怨找选题，看两个杯子怎么拍对比，再试着给通勤博主写一封合作邀请。',
    chapters: [
      { label: '从搜索词找选题', start: 0, article: 'search' },
      { label: '把取杯动作拍清楚', start: 96.45, article: 'feed' },
      { label: '找博主一起试拍', start: 197.6, article: 'outreach' }
    ]
  },
  {
    slug: 'decision',
    topic: '选品与比价',
    duration: '04:28',
    title: '同一只杯子，怎么有人买 89，有人买 99？',
    summary: '先挑出适合上班带的杯子，再用两张尺寸图考考 AI，看看一张券怎么改变两家店的排名。',
    chapters: [
      { label: '在货架上选对规格', start: 0, article: 'shelf' },
      { label: '给 AI 导购出道题', start: 88.25, article: 'agent' },
      { label: '比完价，怎么发给朋友', start: 172.75, article: 'product' }
    ]
  },
  {
    slug: 'settlement',
    topic: '返利与对账',
    duration: '04:51',
    title: '出了 20 单，月底怎么还差 25 元？',
    summary: '昨天的券、今天的返利、月底的广告费，三笔钱分开算。最后换个返利金额，再算一次保本要几单。',
    chapters: [
      { label: '群里的券过期了', start: 0, article: 'private' },
      { label: '返利到哪儿了', start: 85.05, article: 'trust' },
      { label: '算清 100 元广告账', start: 151.4, article: 'paid' }
    ]
  }
].map((item, i) => ({
  ...item,
  number: String(i + 1).padStart(2, '0'),
  path: '/blog/' + item.slug
}))
