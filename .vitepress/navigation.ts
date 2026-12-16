import { solutions } from './plans'
import { SITE_META } from './site-meta'
import { traffic } from './traffic'

const group = (text: string, pages: string[][]) => ({
  text,
  collapsed: true,
  items: pages.map(([text, link]) => ({ text, link }))
})

export const sections = [
  group('新手入门', [
    ['文档中心', '/guide/'],
    ['项目简介', '/guide/intro'],
    ['本地快速开始', '/guide/quick-start'],
    ['系统架构', '/guide/architecture']
  ]),
  group('产品功能', [
    ['功能全景', '/features/overview'],
    ['多端实拍与体验', '/community/showcase']
  ]),
  group('平台接入', [
    ['接入条件与能力矩阵', '/platforms/overview'],
    ['平台配置中心', '/platforms/onboarding-center'],
    ['聚合供应商', '/platforms/vendor-aggregators'],
    ['淘宝与淘宝闪购', '/platforms/taobao-and-shangou'],
    ['京东、拼多多与唯品会', '/platforms/jd-and-pdd-and-vip'],
    ['抖音与穿山甲', '/platforms/douyin-and-csj'],
    ['美团与滴滴', '/platforms/meituan-and-didi']
  ]),
  group('运营使用指南', [
    ['首次推广操作指南', '/guide/operations'],
    ['商品比价与转链', '/features/goods-and-toolbox'],
    ['活动与智能选品', '/features/activity-and-selection'],
    ['CPX 任务与增长', '/features/cpx-and-growth']
  ]),
  group('订单与返利', [
    ['订单归因与资金台账', '/features/order-and-funds-safety'],
    ['推广分销与返利模拟', '/features/distributor-and-rebate']
  ]),
  group('AI 与 MCP', [
    ['AI 智能导购', '/ai/overview'],
    ['知识库、技能与工作流', '/ai/capability-center'],
    ['MCP Server 与工具', '/ai/mcp-server'],
    ['对话与资产边界', '/ai/security-boundaries']
  ]),
  group('开发者中心', [
    ['接入概述', '/developer/overview'],
    ['商品、转链与订单', '/developer/api'],
    ['CPX OpenAPI 与签名', '/developer/cpx'],
    ['AI 编程协作', '/guide/vibe-coding']
  ]),
  group('部署与运维', [
    ['Docker Compose 部署', '/deploy/docker-compose'],
    ['生产环境配置', '/deploy/production']
  ]),
  group('解决方案', [
    ['场景选型', '/cases/overview'],
    ...solutions.map((s) => [s.name, s.link]),
    ['Agentic 生态', '/cases/agentic-ecosystem']
  ]),
  group('版本与授权', [
    ['版本价格', '/pricing'],
    ['授权说明', '/community/license'],
    ['流量主扶持计划', '/community/creator-program'],
    ['合作与赞助', '/community/sponsor-and-ads']
  ]),
  group('常见问题', [
    ['部署与运营排错', '/deploy/faq'],
    ['社区与支持', '/community/community']
  ]),
  group('更新日志', [['版本新特性', '/guide/whats-new']]),
  group('流量来了，然后呢？', [
    ['运营专栏 · 三集视频', '/blog/'],
    ...traffic.map((item) => [item.number + ' ' + item.topic, item.path])
  ])
]

const [
  start,
  product,
  platform,
  operations,
  orders,
  ai,
  developer,
  deploy,
  cases,
  license,
  support,
  updates,
  column
] = sections

export const nav = [
  { text: '首页', link: '/' },
  { text: '产品中心', items: [...product.items, ...operations.items, ...orders.items] },
  { text: '解决方案', items: cases.items },
  { text: '平台接入', items: platform.items },
  { text: 'AI 与 MCP', items: ai.items },
  { text: '开发者中心', link: '/developer/overview' },
  {
    text: '帮助文档',
    items: [start.items[0], column.items[0], start.items[2], ...deploy.items, ...support.items, updates.items[0]]
  },
  { text: '版本价格', link: '/pricing' }
]

export const footerGroups = [
  { text: '产品与功能', items: [...product.items, ...operations.items.slice(0, 2)] },
  { text: '解决方案', items: [cases.items[0], cases.items[1], cases.items[5], cases.items[8]] },
  { text: '开发者资源', items: [...developer.items.slice(0, 3), ai.items[2]] },
  { text: '帮助与支持', items: [start.items[0], column.items[0], ...deploy.items, support.items[0]] },
  { text: '商业合作', items: license.items },
  group('开源社区', [
    ['交流与支持', '/community/community'],
    ['GitHub', SITE_META.repos.github],
    ['Gitee', SITE_META.repos.gitee],
    ['GitCode', SITE_META.repos.gitcode]
  ])
]

export function sectionFor(path: string) {
  return sections.find((s) =>
    s.items.some((item) => item.link === '/' + path.replace(/index\.md$|\.md$/, ''))
  )
}

// Vue 模板中的动态链接不经过 Markdown 的扩展名转换。
export function pageUrl(path: string) {
  if (!path.startsWith('/')) return path
  const [slug, hash] = path.split('#')
  return SITE_META.base + slug.slice(1) + (slug.endsWith('/') ? '' : '.html') + (hash ? '#' + hash : '')
}
