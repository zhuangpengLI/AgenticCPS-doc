/**
 * AgenticCPS 文档站点核心元数据集中配置
 * 若更换正式域名、仓库地址或演示站点，仅需修改此文件即可全站同步生效。
 */
export const SITE_META = {
  title: 'AgenticCPS',
  tagline: '让一个人，也能运营自己的 AI 返利平台。',
  description:
    '从智能选品到推广转链，从订单归因到返利结算，AgenticCPS 帮你搭建一套属于自己的智能导购与联盟营销系统。',
  /** 正式站点根地址（末尾不带斜杠） */
  siteUrl: 'https://zhuangpengli.github.io/AgenticCPS-doc',
  /** GitHub Pages 项目子路径 */
  base: '/AgenticCPS-doc/',
  /** 文档仓库编辑链接 */
  docsRepoEditPattern: 'https://github.com/zhuangpengLI/AgenticCPS-doc/edit/main/:path',
  /** 源码仓库地址 */
  repos: {
    github: 'https://github.com/zhuangpengLI/AgenticCPS',
    gitee: 'https://gitee.com/zhuangpengli/AgenticCPS',
    gitcode: 'https://gitcode.com/lizhuangpeng/AgenticCPS',
    githubIssues: 'https://github.com/zhuangpengLI/AgenticCPS/issues',
    giteeIssues: 'https://gitee.com/zhuangpengli/AgenticCPS/issues',
    bountyForm:
      'https://github.com/zhuangpengLI/AgenticCPS/issues/new?template=feature_bounty.yml',
    featureForm:
      'https://github.com/zhuangpengLI/AgenticCPS/issues/new?template=feature_request.yml'
  },
  /** 在线沙箱演示地址 */
  demo: {
    adminUrl: 'http://106.75.236.70/index',
    h5Url: 'http://106.75.236.70/h5/'
  },
  /** Giscus 评论配置（未填入真实 repoId 与 categoryId 时隐藏评论入口） */
  giscus: {
    repo: 'zhuangpengLI/AgenticCPS',
    repoId: '',
    category: 'Announcements',
    categoryId: ''
  }
} as const
