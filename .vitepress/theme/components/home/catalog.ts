import { withBase } from 'vitepress'
export const shot = (name: string) => withBase('/img/screenshots/' + name + '.png')
const goods = '/features/goods-and-toolbox'
const orders = '/features/order-and-funds-safety'
const rebate = '/features/distributor-and-rebate'
const selection = '/features/activity-and-selection'
export const flow = [
  ['tag', '商品采集', '按通道获取商品', '/platforms/overview'],
  ['spark', '智能选品', '筛选符合需求的好物', selection],
  ['link', '推广转链', '带上专属推广位', goods],
  ['cart', '用户下单', '跳转平台完成购买', '/guide/operations'],
  ['sync', '订单同步', '定时拉取订单状态', orders],
  ['user', '会员归因', '核对订单属于谁', orders],
  ['book', '返利结算', '按规则确认入账', rebate],
  ['wallet', '用户提现', '申请并查看处理结果', orders]
] as const
export const features = [
  [
    '选品与推广',
    '多平台商品搜索与比价',
    '同一件商品，哪里买更合算？',
    '按关键词搜商品，对照规格、优惠券和到手价，分享前再核对平台结算页。',
    'admin-selection-square',
    '商品广场',
    goods
  ],
  [
    '选品与推广',
    '返利工具箱',
    '粉丝只发来一段商品口令？',
    '粘贴链接或口令，先解析商品，再查看优惠和预估返利。',
    'admin-rebate-toolbox',
    '返利工具箱',
    goods
  ],
  [
    '选品与推广',
    '万能转链与批量转链',
    '一组链接来自不同平台？',
    '让工具箱识别平台，按授权通道转链。核对每条结果，单独处理失败项。',
    'admin-rebate-toolbox',
    '转链操作区',
    goods
  ],
  [
    '选品与推广',
    '精选商品与活动中心',
    '每天都要重新整理活动？',
    '将同一主题的商品存入选品库，结合活动中心的会场和有效期安排发布。',
    'admin-activity-center',
    '活动中心',
    selection
  ],
  [
    '智能运营',
    'AI 智能选品',
    '候选商品太多，先看哪些？',
    '用榜单和选品条件缩小范围，复核推荐理由，再将选中的商品送入 AI 写作生成推广草稿。',
    'admin-ai-selection',
    'AI 选品工作台',
    selection
  ],
  [
    '智能运营',
    'AI 导购助手',
    '读者没说商品名，只给了预算？',
    '用自然语言描述使用场景，让助手整理候选商品、比价并解释选择依据。',
    'admin-ai-assistant',
    'AI 联盟助手',
    '/ai/overview'
  ],
  [
    '订单与返利',
    '订单自动同步与归因',
    '下单后为什么还看不到返利？',
    '检查同步任务与平台订单，再用推广标识匹配会员。证据不足时转入核查。',
    'mobile-rebate-workbench',
    '会员端返利工作台',
    orders
  ],
  [
    '订单与返利',
    '返利规则与资金台账',
    '预估和实际到账金额不同？',
    '结合规则、结算状态和售后记录核对余额变化，逐笔追踪冻结与扣回。',
    'mobile-rebate-workbench',
    '会员端返利明细入口',
    rebate
  ],
  [
    '订单与返利',
    '推广员与分销管理',
    '怎样区分个人和团队推广？',
    '从推广员关系和订单记录核对分账对象，在模拟器检查不同规则的计算结果。',
    'mobile-profile',
    '会员个人中心',
    rebate
  ],
  [
    '团队与集成',
    'CPX 任务与增长',
    '想知道推广带来多少有效行动？',
    '按任务生成跟踪链接，通过曝光、点击和转化事件分析各阶段表现。',
    '',
    '',
    '/features/cpx-and-growth'
  ],
  [
    '团队与集成',
    '多租户管理',
    '多个团队怎样分开运营？',
    '按租户管理账号、角色和通道设置。发布前逐个核对推广位和可见数据。',
    'admin-platform-config',
    '租户内的平台配置中心',
    '/guide/architecture'
  ],
  [
    '团队与集成',
    'MCP 与 AI Agent',
    '已有助手如何接入商品能力？',
    '在受控环境登记 MCP 服务，给角色分配只读搜索与比价工具。逐项检查权限后再上线。',
    'admin-mcp-management',
    'MCP 管理',
    '/ai/mcp-server'
  ]
]
export const clients = [
  ['PC 管理后台', 'admin-home-dashboard', '经营看板与业务入口', '/community/showcase'],
  ['移动端 H5', 'mobile-home', '在手机浏览器搜索商品与查券', '/community/showcase'],
  [
    '商城 UniApp',
    'mobile-rebate-workbench',
    '会员返利工作台 · 商城 H5 构建实拍',
    '/features/distributor-and-rebate'
  ],
  ['移动管理端', '', 'admin-uniapp 独立工程，需单独启动。当前无公开演示。', '/guide/quick-start'],
  ['AI 导购', 'admin-ai-assistant', '管理后台的 AI 联盟助手', '/ai/overview']
]
