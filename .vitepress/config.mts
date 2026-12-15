import { defineConfig, type HeadConfig } from 'vitepress'
import { SITE_META } from './site-meta'
import { nav, sections, sectionFor } from './navigation'
import { faq } from './faq'

const url = SITE_META.siteUrl
const site = SITE_META.title
const preview = url + '/img/screenshots/admin-activity-center.png'
export default defineConfig({
  title: site,
  description: SITE_META.description,
  lang: 'zh-CN',
  base: SITE_META.base,
  srcExclude: ['video-intro/**', 'output/**', '.omx/**'],
  lastUpdated: true,
  cleanUrls: false,
  sitemap: { hostname: url + '/' },
  markdown: { lineNumbers: true },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: SITE_META.base + 'img/favicon.svg' }],
    ...['llms', 'llms-full'].map(
      (name) =>
        [
          'link',
          { rel: 'alternate', type: 'text/plain', href: SITE_META.base + name + '.txt', title: name }
        ] as HeadConfig
    ),
    ['meta', { name: 'theme-color', content: '#4854ea' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:site_name', content: site }],
    ['meta', { property: 'og:image', content: preview }],
    ['meta', { property: 'og:image:alt', content: 'AgenticCPS 活动中心管理界面' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: preview }]
  ],
  transformHead({ pageData: p }) {
    if (p.relativePath === '404.md') return [['meta', { name: 'robots', content: 'noindex' }]]
    const home = p.relativePath === 'index.md'
    const canonical = url + '/' + p.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
    const title = home ? p.title : p.title + ' | ' + site
    const description = p.description || SITE_META.description
    const group = sectionFor(p.relativePath)
    const graph: object[] = home
      ? [
          { '@type': 'WebSite', url: canonical, name: site, inLanguage: 'zh-CN', description },
          {
            '@type': 'SoftwareApplication',
            name: site,
            url: canonical,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Linux, Windows, macOS',
            description,
            image: preview
          },
          {
            '@type': 'FAQPage',
            mainEntity: faq.map(([name, text]) => ({
              '@type': 'Question',
              name,
              acceptedAnswer: { '@type': 'Answer', text }
            }))
          }
        ]
      : [
          { '@type': 'WebPage', name: title, url: canonical, description, inLanguage: 'zh-CN' },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { name: '首页', item: url + '/' },
              ...(group && p.relativePath !== 'guide/index.md'
                ? [{ name: '文档中心', item: url + '/guide/' }]
                : []),
              { name: p.title, item: canonical }
            ].map((entry, i) => ({ '@type': 'ListItem', position: i + 1, ...entry }))
          }
        ]
    const head: HeadConfig[] = [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:type', content: home ? 'website' : 'article' }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      [
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
      ]
    ]
    return head
  },
  themeConfig: {
    logo: { src: '/img/logo.svg', alt: 'AgenticCPS' },
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    darkModeSwitchLabel: '深色模式',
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
    nav,
    sidebar: sections,
    socialLinks: [{ icon: 'github', link: SITE_META.repos.github }]
  }
})
