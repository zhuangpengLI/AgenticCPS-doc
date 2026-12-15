/** 首页、定价与功能对比共用商业口径。买断与定制的具体范围以书面报价为准。 */
export const plans = [
  {
    name: '开源社区版',
    price: '¥0',
    description: '个人学习、技术研究与非商业演示',
    benefits: ['前后端源码与部署文档', '公开仓库更新与社区答疑', '按本站政策不可商用，详见授权差异说明'],
    action: '查看开源源码'
  },
  {
    name: '商业授权版',
    price: '¥888 / 年',
    description: '单一主体独立运营，按年授权',
    benefits: ['全量源码与闭源二次开发', '自定义品牌、去版权标识', '授权期内主线更新、部署答疑与优先支持'],
    action: '咨询年度授权',
    recommended: true
  },
  {
    name: '永久买断版',
    price: '咨询报价',
    description: '长期运营，希望一次性获得永久商业授权',
    benefits: ['全量源码与商业版权益', '一次性买断，免年度授权续费', '可洽谈多主体、多域名授权范围'],
    action: '咨询永久买断'
  },
  {
    name: '企业定制版',
    price: '按需报价',
    description: '需要专属渠道、业务集成或部署服务',
    benefits: ['按里程碑约定开发与交付', '可定制平台适配器、AI 导购与行业模板', '可洽谈专属架构师、培训与服务响应时效'],
    action: '咨询企业定制',
    custom: true
  }
]

export const solutions = [
  { name: '一人公司与个人创业者', description: '用一条推广链接串起选品、查单与返利。', link: '/cases/solo-entrepreneur' },
  { name: '淘客、京东客与社群推广者', description: '批量处理混合链接，发布前逐条核对优惠。', link: '/cases/affiliate' },
  { name: '公众号与私域流量主', description: '把读者提问变成可复用的查券入口。', link: '/cases/wechat' },
  { name: '自媒体与内容创作者', description: '从一份选品清单生成多渠道推广草稿。', link: '/cases/ops-selection-team' },
  { name: '返利平台运营团队', description: '按订单核对归属、返利和退款处理记录。', link: '/cases/rebate-operations' },
  { name: 'AI 智能导购创业者', description: '让助手理解预算、比较商品，再引导购买。', link: '/cases/ai-shopping-agent' },
  { name: '软件开发商与技术团队', description: '为已有商城或社区接入导购与任务能力。', link: '/cases/platform-integration' },
  { name: '企业私有化部署客户', description: '按环境、租户和职责组织上线验收。', link: '/cases/enterprise' }
]
