/**
 * AgenticCPS 文档站点核心元数据集中配置
 * 若更换正式域名、仓库地址或演示站点，仅需修改此文件即可全站同步生效。
 */
export const SITE_META = {
  title: 'AgenticCPS',
  tagline: '面向一人公司和小团队的 AI 原生 CPS 联盟返利与智能导购平台',
  description:
    '聚合 8 大电商生活平台、5 大第三方聚合供应商、24 个 AI 模型与 25 个 MCP Tools，让运营与 AI Agent 共用一套可审计的返利与导购底座。',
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
  /** Giscus 评论配置（未填入真实 repoId 时组件将友好折叠并展示开通说明） */
  giscus: {
    repo: 'zhuangpengLI/AgenticCPS',
    repoId: '',
    category: 'Announcements',
    categoryId: ''
  }
} as const
