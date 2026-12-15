import { defineConfig, type HeadConfig } from 'vitepress'
import { SITE_META } from './site-meta'

const SITE_URL = SITE_META.siteUrl.replace(/\/$/, '')

export default defineConfig({
  title: SITE_META.title,
  description: SITE_META.description,
  lang: 'zh-CN',
  base: SITE_META.base,
  srcExclude: ['video-intro/**'],
  lastUpdated: true,
  cleanUrls: false,
  sitemap: {
    hostname: `${SITE_URL}/`
  },
  markdown: {
    lineNumbers: true
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${SITE_META.base}img/favicon.svg` }],
    ['link', { rel: 'alternate', type: 'text/plain', href: `${SITE_META.base}llms.txt`, title: 'LLMs Context' }],
    [
      'link',
      { rel: 'alternate', type: 'text/plain', href: `${SITE_META.base}llms-full.txt`, title: 'Full LLMs Context' }
    ],
    [
      'meta',
      {
        name: 'keywords',
        content:
          'AgenticCPS, CPS 联盟返利, 淘客开源系统, AI 导购, Spring AI 2.0, MCP Server, 淘宝联盟, 京东联盟, 拼多多多多客, 唯品会联盟, 抖音百应, 穿山甲电商, 美团联盟, 淘宝闪购, 滴滴联盟, 大淘客, 好单库, 订单侠, 聚推客, 一人公司, Vibe Coding'
      }
    ],
    ['meta', { name: 'author', content: 'AgenticCPS Team' }],
    [
      'meta',
      {
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      }
    ],
    ['meta', { name: 'googlebot', content: 'index, follow' }],
    ['meta', { name: 'baiduspider', content: 'index, follow' }],
    ['meta', { name: 'theme-color', content: '#6366f1' }],
    ['meta', { name: 'format-detection', content: 'telephone=no' }],
    ['meta', { name: 'ai-context', content: `${SITE_URL}/llms.txt` }],
    ['meta', { name: 'application-name', content: 'AgenticCPS' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:site_name', content: 'AgenticCPS 官方技术文档' }],
    ['meta', { property: 'og:title', content: `${SITE_META.title} - ${SITE_META.tagline}` }],
    ['meta', { property: 'og:description', content: SITE_META.description }],
    ['meta', { property: 'og:url', content: `${SITE_URL}/` }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/img/screenshots/admin-ai-assistant.png` }],
    ['meta', { property: 'og:image:alt', content: 'AgenticCPS AI 联盟助手与返利工作台' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: `${SITE_META.title} - ${SITE_META.tagline}` }],
    ['meta', { name: 'twitter:description', content: SITE_META.description }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/img/screenshots/admin-ai-assistant.png` }]
  ],
  transformHead({ pageData }) {
    const rawPath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '.html')
    const canonicalUrl = `${SITE_URL}/${rawPath}`

    const dynamicHead: HeadConfig[] = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }]
    ]

    if (pageData.relativePath === 'index.md') {
      const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: SITE_META.title,
            description: SITE_META.tagline,
            inLanguage: 'zh-CN'
          },
          {
            '@type': 'SoftwareApplication',
            '@id': `${SITE_URL}/#software`,
            name: SITE_META.title,
            applicationCategory: 'BusinessApplication, DeveloperApplication, ECommercePlatform',
            operatingSystem: 'Linux, Windows, macOS, Docker',
            softwareVersion: '2026.01',
            license: 'https://www.gnu.org/licenses/agpl-3.0.html',
            description: SITE_META.description,
            offers: [
              {
                '@type': 'Offer',
                name: '开源社区版（仅限学习，不可商用）',
                price: '0',
                priceCurrency: 'CNY'
              },
              {
                '@type': 'Offer',
                name: '商业授权版（按年商用、闭源二开）',
                price: '888',
                priceCurrency: 'CNY'
              }
            ],
            author: {
              '@type': 'Organization',
              name: 'AgenticCPS Team',
              url: SITE_URL
            },
            featureList: [
              '原生适配淘宝、京东、拼多多、唯品会、抖音、美团、淘宝闪购、滴滴出行 8 大平台',
              '内置大淘客、好单库、订单侠、聚推客、穿山甲 5 大第三方聚合供应商，支持主备切换',
              'Java 25 + Spring Boot 4.1.2 + Spring AI 2.0.1 + Vue 3.5 + UniApp 三端一体',
              '接入 24 个国内外 AI 模型平台并暴露 25 个结构化 CPS/CPX MCP Tools',
              '严守 AI 对话零资产变更安全红线、多租户隔离与可审计资金台账',
              '支持可用 CPS 返利通过幂等 Saga 兑换 AgenticTokenHub AI Token'
            ]
          },
          {
            '@type': 'FAQPage',
            '@id': `${SITE_URL}/#faq`,
            mainEntity: [
              {
                '@type': 'Question',
                name: '什么是 AgenticCPS？',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'AgenticCPS 是面向一人公司和小团队的开源 AI 原生 CPS 联盟返利与智能导购平台，覆盖选品、搜索比价、转链、订单同步、返利结算、推广员分销与 AI Token 兑换全链路。'
                }
              },
              {
                '@type': 'Question',
                name: '没有企业软著或高额保证金，个人可以快速跑通吗？',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: '可以。推荐使用零门槛组合「大淘客 + 好单库/订单侠 + 聚推客」快速跑通淘宝、京东、拼多多、唯品会及外卖出行活动，成长期再在平台配置中心平滑热切换为各平台官方直连。'
                }
              },
              {
                '@type': 'Question',
                name: 'AI 对话调用 MCP 工具时会不会误扣会员返利或篡改资金？',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: '不会。AgenticCPS 严守 AI 对话零资产变更红线：对话内涉及资产的场景严格限定为只读查询与规则解释；真实返利扣减、提现或 Token 兑换只能经由确定性 UI、服务端登录态与幂等 Saga 完成。'
                }
              },
              {
                '@type': 'Question',
                name: '如何让 Claude、Cursor 或 Codex 接入 AgenticCPS 的商品搜索与转链能力？',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'AgenticCPS 内置 Spring AI MCP Server（cps-mcp-server），默认暴露 SSE 端点 /sse 与 25 个结构化 CPS/CPX 工具，在外部 Agent 客户端配置 SSE URL 即可接入。'
                }
              }
            ]
          }
        ]
      }

      dynamicHead.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(structuredData)
      ])
    }

    return dynamicHead
  },
  themeConfig: {
    logo: '/img/logo.svg',
    siteTitle: 'AgenticCPS',
    editLink: {
      pattern: SITE_META.docsRepoEditPattern,
      text: '在 GitHub 上编辑此页'
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭'
                }
              }
            }
          }
        }
      }
    },
    nav: [
      { text: '💡 新手入门', link: '/guide/intro' },
      { text: '🧩 核心功能', link: '/features/overview' },
      { text: '💎 版本价格', link: '/pricing' },
      { text: '🔌 平台接入', link: '/platforms/overview' },
      { text: '🤖 AI 与 MCP', link: '/ai/overview' },
      { text: '💼 落地场景', link: '/cases/overview' },
      { text: '🚀 部署运维', link: '/deploy/docker-compose' },
      {
        text: '🛠️ 在线工具',
        items: [
          { text: '🔌 8 平台 × 5 供应商选型矩阵', link: '/platforms/overview#platform-matrix' },
          { text: '💰 6 级返利与分账模拟器', link: '/features/distributor-and-rebate#rebate-sim' },
          { text: '🤖 25 个 MCP 工具浏览器', link: '/ai/mcp-server#mcp-explorer' },
          { text: '🔐 OpenAPI 签名调试器', link: '/features/cpx-and-growth#openapi-signer' }
        ]
      },
      {
        text: '🌐 更多',
        items: [
          {
            text: '宣传与社区',
            items: [
              { text: '💎 版本与价格方案', link: '/pricing' },
              { text: '🖥️ 在线演示与实拍截图', link: '/community/showcase' },
              { text: '🎁 流量主扶持计划', link: '/community/creator-program' },
              { text: '💬 交流社区与知识星球', link: '/community/community' },
              { text: '📢 广告合作 / 赞助 / 悬赏', link: '/community/sponsor-and-ads' },
              { text: '📜 开源协议与商业授权', link: '/community/license' }
            ]
          },
          {
            text: '代码仓库',
            items: [
              { text: 'GitHub 主仓库', link: SITE_META.repos.github },
              { text: 'Gitee 国内镜像', link: SITE_META.repos.gitee },
              { text: 'GitCode 镜像', link: SITE_META.repos.gitcode }
            ]
          }
        ]
      }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '新手入门与架构总览',
          items: [
            { text: '📌 项目简介与痛点破局', link: '/guide/intro' },
            { text: '🏗️ 系统架构与模块地图', link: '/guide/architecture' },
            { text: '🚀 10 分钟快速起步', link: '/guide/quick-start' },
            { text: '⚡ AI 编程与 Vibe Coding', link: '/guide/vibe-coding' },
            { text: '✨ 版本核心新特性一览', link: '/guide/whats-new' }
          ]
        }
      ],
      '/features/': [
        {
          text: '核心功能模块全景',
          items: [
            { text: '🧭 核心能力全景与 76 项清单', link: '/features/overview' },
            { text: '💎 版本与价格方案', link: '/pricing' },
            { text: '🔎 商品比价与返利工具箱', link: '/features/goods-and-toolbox' },
            { text: '🎯 活动中心与 AI 选品库', link: '/features/activity-and-selection' },
            { text: '💰 推广分销与 6 级返利规则', link: '/features/distributor-and-rebate' },
            { text: '🛡️ 订单归因与资金安全基线', link: '/features/order-and-funds-safety' },
            { text: '📈 CPX 任务、增长与 OpenAPI', link: '/features/cpx-and-growth' }
          ]
        }
      ],
      '/platforms/': [
        {
          text: '各大平台与供应商接入',
          items: [
            { text: '🗺️ 8 平台 × 5 供应商选型矩阵', link: '/platforms/overview' },
            { text: '⚙️ 平台配置中心五步向导', link: '/platforms/onboarding-center' },
            { text: '🟢 聚合供应商：大淘客/好单库/订单侠/聚推客', link: '/platforms/vendor-aggregators' },
            { text: '🧡 淘宝联盟与淘宝闪购接入', link: '/platforms/taobao-and-shangou' },
            { text: '❤️ 京东、拼多多与唯品会接入', link: '/platforms/jd-and-pdd-and-vip' },
            { text: '🖤 抖音官方百应与穿山甲联盟', link: '/platforms/douyin-and-csj' },
            { text: '💛 美团联盟与滴滴 DUnion SDK', link: '/platforms/meituan-and-didi' }
          ]
        }
      ],
      '/ai/': [
        {
          text: 'AI 能力中心与 MCP 协议',
          items: [
            { text: '🧠 AI 底座与 24 模型平台矩阵', link: '/ai/overview' },
            { text: '🎛️ 能力中心、Skill 与工作流', link: '/ai/capability-center' },
            { text: '🔌 CPS MCP Server 与 25 工具', link: '/ai/mcp-server' },
            { text: '🚧 AI 对话安全边界与风控红线', link: '/ai/security-boundaries' }
          ]
        }
      ],
      '/cases/': [
        {
          text: '落地场景与生态闭环',
          items: [
            { text: '🎯 场景全景与 4 步落地法', link: '/cases/overview' },
            { text: '👤 场景 1：一人公司返利变现', link: '/cases/solo-entrepreneur' },
            { text: '🤖 场景 2：搭建 AI 智能导购助手', link: '/cases/ai-shopping-agent' },
            { text: '📣 场景 3：社群与内容运营选品', link: '/cases/ops-selection-team' },
            { text: '🔗 场景 4：社区/商城低耦合扩展', link: '/cases/platform-integration' },
            { text: '🌐 场景 5：Agentic 三系统生态闭环', link: '/cases/agentic-ecosystem' }
          ]
        }
      ],
      '/deploy/': [
        {
          text: '安装部署与运维排错',
          items: [
            { text: '🐳 Docker Compose 一键部署', link: '/deploy/docker-compose' },
            { text: '🏢 生产环境高可用与安全配置', link: '/deploy/production' },
            { text: '❓ 常见排错指南 (FAQ)', link: '/deploy/faq' }
          ]
        }
      ],
      '/community/': [
        {
          text: '项目宣传与商业生态',
          items: [
            { text: '💎 版本与价格方案', link: '/pricing' },
            { text: '🖥️ 在线演示与产品实拍画廊', link: '/community/showcase' },
            { text: '🎁 流量主扶持计划', link: '/community/creator-program' },
            { text: '💬 交流社区与知识星球', link: '/community/community' },
            { text: '📢 广告合作、赞助与功能悬赏', link: '/community/sponsor-and-ads' },
            { text: '📜 开源协议与商业授权说明', link: '/community/license' }
          ]
        }
      ]
    },
    socialLinks: [{ icon: 'github', link: SITE_META.repos.github }],
    footer: {
      message: '基于 GNU AGPL-3.0 协议开源 · 一人公司 · Vibe Coding · AI 原生返利底座',
      copyright: 'Copyright © 2026 AgenticCPS Team. All rights reserved.'
    }
  }
})
