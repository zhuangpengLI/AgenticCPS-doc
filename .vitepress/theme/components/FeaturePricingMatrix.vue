<template>
  <div class="cps-pricing-wrapper">
    <div v-if="showCards" class="cps-plan-grid">
      <article v-for="(plan, index) in plans" :key="plan.name" class="cps-plan-card" :class="{ featured: plan.recommended }">
        <h3>{{ plan.name }} <small v-if="plan.recommended">运营推荐</small></h3>
        <p>{{ plan.description }}</p>
        <strong class="cps-plan-price">{{ plan.price }}</strong>
        <ul>
          <li v-for="benefit in plan.benefits" :key="benefit">{{ benefit }}</li>
        </ul>
        <a v-if="index === 0" class="cps-plan-btn" :href="SITE_META.repos.github" target="_blank" rel="noopener noreferrer">{{ plan.action }}</a>
        <a v-else class="cps-plan-btn" href="#contact-sales">{{ plan.action }}</a>
        <a class="cps-plan-sublink" :href="plan.custom ? '#custom-services' : '#feature-matrix'">
          {{ plan.custom ? '了解定制服务' : '对比全部权益' }} ↓
        </a>
      </article>
    </div>

    <!-- 完整功能与版本对比矩阵 -->
    <div id="feature-matrix" class="cps-tool-card">
      <div class="cps-tool-header">
        <div class="cps-tool-title">
          <span>{{ matrixTitle }}</span>
          <span class="cps-tool-badge">{{ categories.length }} 大类 · {{ totalCount }} 项功能</span>
          <span v-if="onlyDiff" class="cps-tool-badge gold">仅看版本差异</span>
        </div>
        <div class="matrix-controls">
          <label class="diff-toggle">
            <input v-model="onlyDiff" type="checkbox" />
            <span>仅看版本差异项</span>
          </label>
          <input
            v-model="keyword"
            type="search"
            aria-label="查找功能、平台或说明"
            placeholder="搜索功能名称、平台或说明..."
            class="matrix-search"
          />
        </div>
      </div>

      <div class="cps-tool-body">
        <!-- 分类筛选胶囊 -->
        <div class="cat-pills">
          <button
            class="chip"
            :aria-pressed="activeCategory === 'all'"
            :class="{ active: activeCategory === 'all' }"
            @click="activeCategory = 'all'"
          >
            全部模块 ({{ totalCount }})
          </button>
          <button
            v-for="cat in categories"
            :key="cat.id"
            class="chip"
            :aria-pressed="activeCategory === cat.id"
            :class="{ active: activeCategory === cat.id }"
            @click="activeCategory = cat.id"
          >
            {{ cat.name }} ({{ cat.items.length }})
          </button>
        </div>

        <div class="matrix-tip-bar">
          <span>点击功能旁的 <span class="q-badge-inline">?</span> 查看说明。</span>
          <span class="match-count" aria-live="polite">当前展示 <strong>{{ matchedCount }}</strong> / {{ totalCount }} 项</span>
        </div>

        <!-- 分类对比表 -->
        <div class="table-wrap" tabindex="0" role="region" aria-label="版本对照表，可横向滚动">
          <table class="f-table">
            <thead>
              <tr>
                <th style="width: 150px;">功能分类</th>
                <th style="min-width: 210px;">功能项与详细说明</th>
                <th v-for="plan in plans" :key="plan.name" class="col-plan" :class="{ 'col-pro': plan.recommended }">
                  <div>{{ plan.name }}</div>
                  <div class="th-sub">{{ plan.price }}</div>
                </th>
              </tr>
            </thead>
            <tbody>
              <template v-for="group in filteredGroups" :key="group.id">
                <tr
                  v-for="(item, idx) in group.items"
                  :key="item.id"
                  :class="{ 'is-diff': isDiffRow(item) }"
                >
                  <td
                    v-if="idx === 0"
                    :rowspan="group.items.length"
                    class="cat-cell"
                  >
                    <div class="cat-name">{{ group.name }}</div>
                    <div class="cat-count">{{ group.items.length }} 项能力</div>
                  </td>
                  <td class="item-cell">
                    <div class="item-head">
                      <span class="item-name">{{ item.name }}</span>
                      <span v-if="item.tag" class="item-tag">{{ item.tag }}</span>
                      <button
                        v-if="item.tip"
                        type="button"
                        class="q-btn"
                        :aria-expanded="openTipId === item.id"
                        :title="item.tip"
                        :aria-label="item.tip"
                        @click="toggleTip(item.id)"
                      >
                        ?
                      </button>
                    </div>
                    <div class="item-desc">{{ item.desc }}</div>
                    <div v-if="openTipId === item.id && item.tip" class="item-tip-box">
                      {{ item.tip }}
                    </div>
                  </td>
                  <td class="col-plan">
                    <span class="status-cell" :class="cellClass(item.community)">
                      {{ cellLabel(item.community) }}
                    </span>
                  </td>
                  <td class="col-plan col-pro">
                    <span class="status-cell" :class="cellClass(item.commercial)">
                      {{ cellLabel(item.commercial) }}
                    </span>
                  </td>
                  <td class="col-plan">
                    <span class="status-cell" :class="cellClass(item.buyout ?? item.enterprise)">
                      {{ cellLabel(item.buyout ?? item.enterprise) }}
                    </span>
                  </td>
                  <td class="col-plan">
                    <span class="status-cell" :class="cellClass(item.enterprise)">
                      {{ cellLabel(item.enterprise) }}
                    </span>
                  </td>
                </tr>
              </template>
              <tr v-if="filteredGroups.length === 0">
                <td colspan="6" class="empty-row">
                  未匹配到符合条件的功能项，请清空关键词或切换分类查看。
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="matrix-footnote">
          对比表列出软件模块和本站销售政策。上游账号资格、平台权限及模型费用请另行确认。
          买断与定制的服务范围以合同为准。社区版商用表述有差异，请查看
          <a :href="withBase('/community/license.html#differences')">仓库与本站的授权说明</a>。
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { SITE_META } from '../../site-meta'
import { plans } from '../../plans'

withDefaults(
  defineProps<{
    showCards?: boolean
    matrixTitle?: string
  }>(),
  {
    showCards: true,
    matrixTitle: '全模块功能清单与版本权益对比矩阵'
  }
)

type CellValue = boolean | string

interface FeatureItem {
  id: string
  name: string
  desc: string
  tip?: string
  tag?: string
  community: CellValue
  commercial: CellValue
  buyout?: CellValue
  enterprise: CellValue
}

interface FeatureCategory {
  id: string
  name: string
  items: FeatureItem[]
}

const keyword = ref('')
const activeCategory = ref<string>('all')
const onlyDiff = ref(false)
const openTipId = ref<string | null>(null)

function toggleTip(id: string) {
  openTipId.value = openTipId.value === id ? null : id
}

const categories: FeatureCategory[] = [
  {
    id: 'platforms',
    name: '电商与本地生活渠道',
    items: [
      {
        id: 'p-taobao',
        name: '淘宝 / 天猫联盟',
        desc: '淘宝联盟商品检索、淘口令与推广链接',
        tip: '需要分别确认官方或聚合账号的商品权限、转链权限与查单范围。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-jd',
        name: '京东联盟',
        desc: '京东商品、推广链接与订单查询适配',
        tip: '按京东账号模式检查订单权限。搜索成功无法证明能查询指定推广位的订单。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-pdd',
        name: '拼多多多多客',
        desc: '多多进宝商品与推广链接适配',
        tip: '根据平台、媒体类型与供应商核实资质及费用，免保证金并非通用条件。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-vip',
        name: '唯品会品牌特卖',
        desc: '唯品会品牌商品与推广链接适配',
        tip: '按所选通道核对商品标识、授权范围及订单返回字段。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-douyin',
        name: '抖音电商（百应 / 穿山甲）',
        desc: '抖音商品与推广场景适配',
        tip: '百应与穿山甲分别申请权限，需单独核对各自的可用接口。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-meituan',
        name: '美团联盟本地生活',
        desc: '美团本地生活与会场推广适配',
        tip: '外卖、团购与到店场景的授权和订单字段可能不同。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-eleme',
        name: '淘宝闪购 / 饿了么',
        desc: '本地生活活动与推广入口',
        tip: '按账号验证会场、推广链接和回传的归因标识。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-didi',
        name: '滴滴出行',
        desc: '出行活动与推广入口',
        tip: '按实际授权验证跳转路径、订单同步和会员归属。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-dual',
        name: '多供应商配置与切换',
        desc: '大淘客、好单库、订单侠、聚推客与穿山甲适配',
        tip: '平台覆盖与可用能力因供应商而异，切换后应复查历史订单。',
        tag: '核心架构',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'onboarding',
    name: '平台配置与接入治理',
    items: [
      {
        id: 'o-wizard',
        name: '平台配置中心五步向导',
        desc: '可视化完成平台启停、主备供应商、密钥、推广位与返利比例配置',
        tip: '无需手改配置文件或手写 SQL，运营人员按五步向导即可上线新平台。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'o-check',
        name: '草稿态与真实上游连接自检',
        desc: '发布前自动执行结构校验、能力完整性检查与上游连通性验证',
        tip: '携带版本号与稳定配置指纹，防止多人并发编辑冲突或错误配置“半发布”。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'o-hot',
        name: '热发布与事务级缓存失效',
        desc: '发布供应商配置后刷新缓存并复查路由',
        tip: '多实例部署需检查各节点配置版本，换通道后分别验证商品、转链与订单。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'o-pid',
        name: '多供应商默认推广位与渠道绑定',
        desc: '统一维护各供应商默认 PID、RID/SID 与会员专属备案关系',
        tip: '清晰区分公共默认推广位与会员个人可信归因映射，降低错绑漏单风险。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'o-secret',
        name: '凭证加密存储与密钥中间脱敏',
        desc: 'AppSecret / AuthToken 加密落库，后台展示自动打码',
        tip: '检查部署环境的加密配置和响应字段，分享配置截图时遮盖凭证。',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'toolbox',
    name: '搜券比价与返利工具箱',
    items: [
      {
        id: 't-search',
        name: '跨平台聚合搜索商品',
        desc: '支持指定单平台或全平台并发检索高佣好物与隐藏优惠券',
        tip: '同时服务 PC 后台商品广场、移动端查券首页与 MCP 工具 cps_search_goods。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 't-hot',
        name: '热搜 Top100 / 联想词 / 以图搜货',
        desc: '内置大淘客热搜榜单、实时输入联想与图片搜同款能力',
        tip: '降低 C 端用户找券门槛，帮助运营快速捕捉全网实时热搜需求。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 't-compare',
        name: '全网同款比价与历史价格参考',
        desc: '按券后价、预估返利与到手净价排序，接入好单库历史价格曲线',
        tip: '明确标注营销快照与最终结算边界，帮用户识别真实好价而非先涨后降。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 't-parse',
        name: '万能链接 / 淘口令纯解析',
        desc: '自动识别淘宝/京东/拼多多/唯品会/抖音链接，纯解析不产生冗余落链',
        tip: '快速提取商品标题、券面额、有效期与预估佣金，方便运营审品。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 't-batch',
        name: '混合平台智能批量转链',
        desc: '单批最多支持 20 条跨平台混合链接/文案，逐条容错输出',
        tip: '自动识别每条文案所属平台并路由至主供应商，单条失败不阻断整批处理。',
        tag: '效率利器',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 't-check',
        name: '推广归属检测与优惠券实时校验',
        desc: '核验外部链接归属推广位及优惠券余量、门槛与有效期',
        tip: '发单前拦截过期券或“死券”，避免社群发单失效影响用户体验。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 't-gift',
        name: '淘礼金运营计划测算',
        desc: '支持淘礼金预算测算与活动计划编排',
        tip: '默认严格走计划测算流程，不直接触发无确认资金发放，降低误发风险。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 't-handoff',
        name: 'CPS → AI 推广草稿一键联动',
        desc: '工具箱或选品页一键推送商品卖点至 AI 写作生成带货文案',
        tip: '通过 ai-handoff 自动带入券后价与推广链接，生成多渠道推广草稿，发布前需复核。',
        tag: 'AI 提效',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'selection',
    name: '活动中心、选品与增长',
    items: [
      {
        id: 's-activity',
        name: '官方 / 聚合活动中心一键同步',
        desc: '汇聚外卖、打车、本地生活、大促会场等 CPS/CPA 官方活动',
        tip: '按热门、美团、饿了么、抖音、飞猪、淘京拼自动分 Tab 聚合，过期活动自动过滤。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 's-theme',
        name: '自定义选品主题库',
        desc: '按大促、人群或垂类维护专题货架，支持从大淘客/好单库一键导入',
        tip: '自动去重更新，发布后可直接被 AI 导购 MCP 工具调用推荐给用户。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 's-aiwork',
        name: 'AI 选品工作台',
        desc: '确定性规则评分排序 + 大模型生成卖点与推荐理由',
        tip: 'LLM 不可用时平滑降级为规则评分，严禁 AI 篡改价格、券额与佣金事实字段。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 's-resonance',
        name: '多来源共振爆品发现',
        desc: '交叉比对综合榜、销量榜、高佣榜、2 小时热销与全天热销',
        tip: '对应 cps_find_resonance_goods，用于比较不同榜单的候选商品。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 's-master',
        name: '商品主档与价格趋势快照',
        desc: '沉淀跨来源商品映射（cps_goods_master）与历史价格走势',
        tip: '辅助运营建立长期高复购选品资产库，区分营销快照与订单结算事实。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 's-shortlink',
        name: '自有短链与渠道转化漏斗',
        desc: '生成平台自有推广短链，统计各渠道点击与下单转化率',
        tip: '支持公众号、社群、小红书与 AI 导购卡片分渠道复盘 ROI。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 's-cpx',
        name: 'CPX 任务大厅、Tracking Link 与 A/B 实验',
        desc: '承接 CPA/CPL/CPS 推广任务、事件上报、风控告警与实验分流',
        tip: '贯通曝光→点击→线索→转化全链路漏斗，配套 6 个 cpx_* MCP 工具。',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'rebate',
    name: '返利规则与推广分销',
    items: [
      {
        id: 'r-6level',
        name: '6 级返利比例优先级规则引擎',
        desc: '会员指定平台 > 会员全平台 > 等级指定平台 > 等级全平台 > 平台默认 > 全局兜底',
        tip: '灵活满足大客户/KOC 定制高返、会员阶梯激励与分平台差异化毛利控制。',
        tag: '精准分佣',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'r-promoter',
        name: '推广员申请审核与等级体系',
        desc: '支持会员移动端提交推广员申请、后台审核与多等级晋升配置',
        tip: '将自购老客低成本转化为裂变推广员，持续扩大私域带货规模。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'r-team',
        name: '邀请锁粉关系与团队业绩统计',
        desc: '自动绑定邀请链，实时查看直推成员、团队订单与分销收益',
        tip: '移动端推广员中心直观呈现预估收益、已结算收益与团队贡献明细。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'r-split',
        name: '多级分账与防超发校验',
        desc: '在订单结算佣金池内拆分自购返利、上级分账与平台净留存',
        tip: '严格校验总分账比例 ≤ 100%，全部分账流水同步写入不可变审计台账。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'r-cent',
        name: '全链路按“分”整数核算',
        desc: '所有佣金、返利、冻结与提现金额以整数分运算与落库',
        tip: '分账核对应同时检查取整规则和尾差归属。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'r-dualend',
        name: '管理后台 + 移动端双端分销工作台',
        desc: '后台规则配置与账目核对，H5 端推广物料、团队与提现一站闭环',
        tip: '位于 mall-uniapp/pages/cps/promoter/，会员打开手机即可查券、推广与提现。',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'safety',
    name: '订单归因与资金安全',
    items: [
      {
        id: 'f-sync',
        name: '多供应商并发订单同步与失败补偿',
        desc: 'Quartz 定时按时间窗口与 checkpoint 并发拉取多平台订单',
        tip: '支持网络抖动重试与断点补偿，最大限度降低上游接口波动导致的漏单。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'f-fsm',
        name: '订单全生命周期状态机与退款冲红',
        desc: 'placed → paid → received → settled → credited，退款/维权自动扣回或记欠款',
        tip: '完整留痕每一次佣金修正与维权事件，保护平台资金不被恶意退款薅羊毛。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'f-attr',
        name: '可信归因映射审计',
        desc: '仅命中已验证 specialId/relationId/专属 PID/SID 的订单自动入账',
        tip: '严禁把无法确认归属的公共池订单直接自动打款给任意会员。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'f-claim',
        name: '未归属订单人工申领闭环',
        desc: '无明确归属订单正常落库对账，会员可凭订单号发起申领由运营审核入账',
        tip: '兼顾财务安全与 C 端体验，避免掉单投诉同时守住资金风控。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'f-ledger',
        name: '统一不可变资金台账',
        desc: '入账、冻结、解冻、扣减、提现与兑 Token 全部写入 cps_rebate_asset_ledger',
        tip: '每条流水强制携带 sourceSystem、sourceOrderId、tenantId、memberId 与 idempotencyKey。',
        tag: '金融级',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'f-withdraw',
        name: '会员提现账户管理与风控审批',
        desc: '提现申请先冻结 AVAILABLE 余额并过风控规则，打款确认扣减、驳回自动解冻',
        tip: '支持提现门槛、手续费策略与多状态追踪，付款后核对支付结果。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'f-migration',
        name: '资产迁移十类预检门禁',
        desc: '老账户迁移 V2 统一台账前按租户自动执行十类一致性风险预检',
        tip: '覆盖重复键、NULL 对账、孤儿流水等核验，核对期初余额差异。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'f-auth',
        name: '服务端可信身份上下文防越权',
        desc: '会员端接口强制取服务端登录态，彻底忽略客户端传参 memberId/userId',
        tip: '结合全库 tenant_id 多租户隔离，需按租户和角色验证可见范围。',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'ai-center',
    name: 'AI 能力中心与模型接入',
    items: [
      {
        id: 'a-models',
        name: '多家模型服务统一接入',
        desc: '覆盖通义千问、DeepSeek、豆包、混元、硅基流动、OpenAI、Claude、Gemini、Ollama 等',
        tip: '基于 Spring AI 2.0.1 与 AiModelFactory 统一调度，支持本地离线模型与云端 API 混用。',
        tag: '24 平台',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'a-reason',
        name: '思考档位与多源联网搜索',
        desc: '适配推理模型 Reasoning Effort 控制，内置 DeepSeek/博查/百度联网搜索',
        tip: '按业务场景灵活平衡回答深度、响应延迟与 Token 成本。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'a-role',
        name: '聊天角色版本与会话不可变快照',
        desc: '导购角色 Prompt 与工具配置支持版本回滚，会话启动自动冻结能力快照',
        tip: '后台热改配置不会造成进行中对话漂移，并严格隔离管理端与 C 端角色权限。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'a-skill',
        name: '治理型 AI Skill 与元技能 skill-creator',
        desc: '支持自然语言生成标准 Skill，遵循 DRAFT→REVIEWING→PUBLISHED 生命周期',
        tip: '上线前可在只读沙箱验证工具调用与知识库召回表现，避免脏指令上线。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'a-pkg',
        name: '目录化 AI 文件技能包（AiSkillPackage）',
        desc: '按租户托管 SKILL.md / scripts / reference 目录型技能资产',
        tip: '支持智能体在对话中按需渐进式加载参考文档，兼顾专业度与 Token 节约。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'a-rag',
        name: 'RAG 知识库与 4 种向量存储',
        desc: '支持 PDF/Word/Markdown 导入与 QA 切分，兼容 Simple/Redis/Qdrant/Milvus',
        tip: '用于沉淀平台佣金规则、售后 FAQ 与社群运营话术，支持在线召回测试。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'a-workflow',
        name: 'Tinyflow 可视化 DAG 工作流',
        desc: '拖拽编排“检索→调用 CPS 业务节点→大模型总结→输出文案”自动化流水线',
        tip: '内置 CpsInternalNodeParser，画布中直接选用中文名 CPS 内部工具节点。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'a-audit',
        name: 'Token 用量统计与请求审计轨迹',
        desc: '全量记录输入/输出 Token、耗时、模型路由与工具调用链路',
        tip: '方便一人公司与企业精细化核算 AI 算力成本并定位对话异常。',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'multimodal',
    name: '多模态创作与 AI 导购',
    items: [
      {
        id: 'm-write',
        name: 'AI 写作与多渠道带货文案',
        desc: '一键生成适配微信社群、朋友圈、小红书与公众号的种草推广文案',
        tip: '与返利工具箱及选品库深度联动，未指定模型时自动回退默认对话模型。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'm-media',
        name: 'AI 绘图与多模型 AI 视频生成',
        desc: '支持文生图/图生图，集成豆包 Seedance、即梦、可灵、海螺、通义万相、Veo',
        tip: '一站生成商品宣传图与短视频带货素材，减少外采工具切换成本。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'm-drama',
        name: 'AI 短剧 / 漫剧创作工作台',
        desc: '完整覆盖短剧项目、剧本、角色视觉资产、分镜画布与异步合成',
        tip: '助力内容团队探索短视频/短剧流量矩阵与 CPS 导购挂车变现。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'm-office',
        name: 'AI 音乐 / TTS / ASR / OCR / PPT / 思维导图',
        desc: '覆盖语音口播配音、图片商品识别、汇报 PPT 与思维导图生成',
        tip: '满足自媒体口播、选品拆解与商务提案等多场景创作需求。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'm-chat',
        name: '移动端 H5 AI 智能导购页',
        desc: '会员在手机端自然语言提问，实时渲染结构化商品卡、比价卡与返利卡',
        tip: '位于 mall-uniapp/pages/cps/ai-chat.vue，让传统搜券商城升级为对话式导购体验。',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'mcp',
    name: 'MCP 协议与 Agentic 生态',
    items: [
      {
        id: 'c-server',
        name: '内置 CPS MCP Server',
        desc: '配置 MCP 客户端，按授权范围提供工具',
        tip: '覆盖搜券、比价、选品、转链、CPX 任务与只读余额查询，按角色配置可用工具。',
        tag: 'AI 原生',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'c-client',
        name: '外部 MCP 注册与策略治理中心',
        desc: '按租户登记本地/远程 MCP Server（SSE / Streamable HTTP），自动发现工具',
        tip: '支持 NONE / BEARER / API_KEY 认证，并统计调用成功率与响应延迟。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'c-confirm',
        name: '高风险工具默认停用与人工二次确认',
        desc: '新发现高风险工具默认关闭，须加白审批，敏感执行强制二次确认',
        tip: '二次确认令牌绑定有效期、租户、会话与所有者，防止重放攻击。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'c-redline',
        name: 'AI 对话零资产变更安全红线',
        desc: '对话仅允许只读查询资产。提现与兑换应由用户在专用页面发起',
        tip: '上线前排除资产写入工具，并验证对话角色与网关授权范围。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'c-openapi',
        name: 'CPX OpenAPI 签名与事件上报',
        desc: '供获授权的业务服务端上报曝光、点击、线索或转化事件',
        tip: '根据开发者中心的接口说明准备签名字段，避免把内部管理接口作为合作方接口。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'c-tokenhub',
        name: '返利兑换 AgenticTokenHub AI Token',
        desc: '已结算 AVAILABLE 返利经本地冻结与幂等 Saga 兑换 AI Token 算力',
        tip: '形成“购物消费返利 → 兑换 AI Token → 反哺智能体使用”的生态增长闭环。',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'platform-ops',
    name: '三端一体与部署运维',
    items: [
      {
        id: 'd-admin',
        name: 'PC 管理后台（admin-vue3）',
        desc: '基于 Vue 3.5 + Vite 8 + Element Plus + TypeScript，全功能可视化运营后台',
        tip: '涵盖经营总览、平台配置中心、返利工具箱、选品库、分销财务与 AI 能力中心。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'd-mall',
        name: '会员返利商城端（mall-uniapp）',
        desc: '基于 UniApp / Vue 3.5，支持编译 H5、微信小程序等多端部署',
        tip: '集成跨平台查券、比价详情、返利工作台、推广员团队与 AI 导购页。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'd-admin-app',
        name: '移动管理端（admin-uniapp）',
        desc: '基于 UniApp 3 / unibest，方便运营人员随时在手机端查看与处理业务',
        tip: '助力一人公司与移动办公团队随时随地盯盘与审批。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'd-tenant',
        name: 'SaaS 多租户隔离与 RBAC 权限体系',
        desc: '原生支持多租户数据隔离、菜单角色权限、定时任务与操作审计日志',
        tip: '单套部署既可服务自有业务，也可扩展多主体独立站点。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'd-docker',
        name: 'Docker Compose 一键打包与部署套件',
        desc: '提供部署编排与离线归集方案，容量按实际负载评估',
        tip: '先检查数据库、缓存、后端和前端代理的连接。',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'licensing',
    name: '商业授权、服务与定制',
    items: [
      {
        id: 'l-study',
        name: '个人学习、技术研究与非商业演示',
        desc: '自由克隆源码、本地调试与架构学习',
        tip: '开源社区版永久免费，欢迎 Star、提 Issue 与 PR 共建生态。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'l-commercial',
        name: '正式商业运营授权（公网商用盈利）',
        desc: '允许对外上线返利商城、AI 导购、私域变现或企业内部正式生产运营',
        tip: '本站商业政策标注社区版不可商用。仓库 README 有不同说明，详见授权差异。',
        tag: '核心差异',
        community: false,
        commercial: true,
        enterprise: true
      },
      {
        id: 'l-closed',
        name: '闭源二次开发授权',
        desc: '可按商业授权范围闭源二次开发',
        tip: '获得书面/电子商业授权后，可安全进行闭源定制与自有品牌运营。',
        tag: '核心差异',
        community: false,
        commercial: true,
        enterprise: true
      },
      {
        id: 'l-whitelabel',
        name: '去除官方版权标识与品牌 OEM 定制',
        desc: '允许替换页脚版权、系统名称、Logo 与移动端品牌视觉',
        tip: '开源版须保留原始版权与协议声明；商业版与定制版可完全替换为自有品牌。',
        community: false,
        commercial: true,
        enterprise: true
      },
      {
        id: 'l-zero-fee',
        name: '零平台佣金抽成与自主管理数据',
        desc: '独立私有化部署在自有服务器，联盟佣金与会员数据全归己有',
        tip: '区别于按单抽成或收技术服务费的托管 SaaS，业务起量后无额外分成负担。',
        community: '仅非商用',
        commercial: true,
        enterprise: true
      },
      {
        id: 'l-updates',
        name: '主线版本更新与上游接口适配同步',
        desc: '获取持续迭代的新特性、联盟接口变更适配与安全漏洞补丁',
        tip: '商业版在授权期内享受主线持续更新与升级指引；企业定制版支持专属版本升级护航。',
        community: '公开仓库同步',
        commercial: '授权期内同步',
        buyout: '升级范围按约定',
        enterprise: '可约定专属升级'
      },
      {
        id: 'l-support',
        name: '部署指导与技术支持服务',
        desc: '覆盖服务器环境搭建、通道配置排错与升级迁移支持',
        tip: '商业版享群主/售后优先响应与部署排错协助；企业定制版配 1 对 1 专属架构师与 SLA 保障。',
        community: '交流群互助',
        commercial: '优先答疑+部署协助',
        buyout: '支持范围按约定',
        enterprise: '可约定专属架构师与 SLA'
      },
      {
        id: 'l-buyout',
        name: '源码永久买断与多主体/多域名授权',
        desc: '一次性买断永久商业授权，支持集团多主体、多项目复用部署',
        tip: '商业授权版为单主体按年授权（¥888/年）；需永久买断或多主体部署请咨询客服。',
        community: false,
        commercial: '单主体 / 按年',
        buyout: '永久买断 / 多主体可谈',
        enterprise: '按合同约定'
      },
      {
        id: 'l-custom',
        name: '专属定制开发、对公合同与增值税发票',
        desc: '支持新平台适配器、AI 购物 Agent、行业 App 模板定制及正式商务签约',
        tip: '商业版支持开具软件服务发票；企业定制版支持对公转账、定制合同、专票与团队源码培训。',
        community: false,
        commercial: '支持开票',
        buyout: '合同及开票',
        enterprise: '合同、专票与定制交付'
      }
    ]
  }
]

const totalCount = computed(() =>
  categories.reduce((sum, c) => sum + c.items.length, 0)
)

function isDiffRow(item: FeatureItem): boolean {
  return !(
    item.community === item.commercial && item.commercial === item.enterprise &&
    (item.buyout === undefined || item.buyout === item.enterprise)
  )
}

const filteredGroups = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return categories
    .filter((cat) => activeCategory.value === 'all' || cat.id === activeCategory.value)
    .map((cat) => {
      const items = cat.items.filter((item) => {
        if (onlyDiff.value && !isDiffRow(item)) return false
        if (!kw) return true
        return `${cat.name} ${item.name} ${item.desc} ${item.tip ?? ''} ${item.tag ?? ''}`
          .toLowerCase()
          .includes(kw)
      })
      return { ...cat, items }
    })
    .filter((cat) => cat.items.length > 0)
})

const matchedCount = computed(() =>
  filteredGroups.value.reduce((sum, g) => sum + g.items.length, 0)
)

function cellLabel(val: CellValue): string {
  if (val === true) return '✓'
  if (val === false) return '✗'
  return val
}

function cellClass(val: CellValue): string {
  if (val === true) return 'yes'
  if (val === false) return 'no'
  return 'text'
}
</script>

<style scoped>
.cps-pricing-wrapper {
  margin: 20px 0 32px;
}
#feature-matrix { scroll-margin-top: calc(var(--vp-nav-height) + 20px); }

.cps-plan-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 36px;
}

@media (max-width: 1080px) {
  .cps-plan-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 610px) {
  .cps-plan-grid { grid-template-columns: 1fr; }
}
.cps-plan-card {
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg);
  padding: 22px 18px 18px;
  display: flex;
  flex-direction: column;
}
.cps-plan-card.featured {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
}
.cps-plan-card h3 {
  font-size: 18px;
  margin: 0;
  line-height: 1.5;
}
.cps-plan-card small {
  font-size: 11px;
  color: var(--vp-c-brand-1);
  white-space: nowrap;
}
.cps-plan-card p, .cps-plan-card li {
  color: var(--vp-c-text-2);
  line-height: 1.6;
  font-size: 14px;
}
.cps-plan-card p { margin: 8px 0 14px; min-height: 3.2em; }
.cps-plan-price { font-size: 26px; line-height: 1.4; }
.cps-plan-card ul { padding-left: 18px; margin: 16px 0 24px; }
.cps-plan-card li + li { margin-top: 8px; }
.cps-plan-card li::marker { color: var(--vp-c-brand-1); }
.cps-plan-btn {
  display: block;
  text-align: center;
  margin-top: auto;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 11px 8px;
  font-weight: 600;
  font-size: 14px;
  border-radius: 8px;
  text-decoration: none;
}
.featured .cps-plan-btn, .cps-plan-btn:hover {
  background: var(--vp-c-brand-3);
  color: var(--vp-c-white);
}
.cps-plan-sublink { text-align: center; font-size: 13px; margin-top: 10px; text-decoration: none; }
.cps-plan-sublink:hover { text-decoration: underline; }

/* 矩阵工具栏 */
.matrix-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.diff-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  cursor: pointer;
  user-select: none;
}

.matrix-search {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  width: min(230px, 100%);
}

.cat-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 14px;
}

.chip {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.18s;
}

.chip:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.chip.active {
  background: var(--vp-c-brand-3);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
  font-weight: 600;
}

.matrix-tip-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 9px 12px;
  border-radius: 10px;
  background: var(--vp-c-bg-alt);
  margin-bottom: 14px;
  font-size: 12.5px;
  color: var(--vp-c-text-2);
}

.q-badge-inline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 11px;
  font-weight: 700;
}

.match-count {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.table-wrap {
  overflow: auto;
  max-height: min(70vh, 820px);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
}
.table-wrap .f-table {
  display: table;
  border-collapse: separate;
  border-spacing: 0;
  overflow: visible;
}
.f-table thead th { position: sticky; top: 0; z-index: 1; background: var(--vp-c-bg-soft); }
.f-table .item-cell { min-width: 260px; }
@media (max-width: 760px) {
  .cps-plan-card p { min-height: 0; }
  .cps-pricing-wrapper .cps-tool-body { padding: 12px; }
  .f-table .cat-cell, .f-table th:first-child { display: none; }
  .f-table td, .f-table th { padding: 8px; }
  .f-table .item-cell { min-width: 190px; }
  .cat-pills { flex-wrap: nowrap; overflow-x: auto; padding: 4px 0; }
  .chip { flex-shrink: 0; }
}

.f-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  margin: 0 !important;
}

.f-table th {
  text-align: left;
  vertical-align: middle;
}

.f-table th.col-plan,
.f-table td.col-plan {
  text-align: center;
  width: 126px;
  min-width: 112px;
  vertical-align: middle;
}

.f-table th.col-pro {
  background: var(--vp-c-bg-alt) !important;
  color: var(--vp-c-brand-1);
}

.f-table td.col-pro {
  background: rgba(99, 102, 241, 0.04);
}

.dark .f-table td.col-pro {
  background: rgba(129, 140, 248, 0.07);
}

.th-sub {
  font-size: 11px;
  font-weight: 500;
  color: var(--vp-c-text-3);
  margin-top: 2px;
}

.col-pro .th-sub {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.cat-cell {
  background: var(--vp-c-bg-alt) !important;
  vertical-align: top;
  text-align: center;
  padding: 14px 10px !important;
}

.cat-name {
  font-weight: 700;
  font-size: 13px;
  color: var(--vp-c-text-1);
  line-height: 1.4;
}

.cat-count {
  font-size: 11px;
  color: var(--vp-c-text-3);
  margin-top: 4px;
}

.item-cell {
  vertical-align: middle;
}

.item-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.item-name {
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.item-tag {
  font-size: 10.5px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--cps-gold-soft);
  color: var(--cps-gold);
}

.q-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  line-height: 1;
  padding: 0;
  transition: transform 0.15s;
}

.q-btn:hover {
  transform: scale(1.1);
}

.item-desc {
  font-size: 12px;
  color: var(--vp-c-text-2);
  margin-top: 3px;
  line-height: 1.5;
}

.item-tip-box {
  margin-top: 6px;
  padding: 7px 10px;
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-text-1);
  font-size: 12px;
  line-height: 1.55;
  border-left: 3px solid var(--vp-c-brand-1);
}

.status-cell {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 12px;
  padding: 2px 9px;
  border-radius: 999px;
  white-space: normal;
}

.status-cell.yes {
  width: 24px;
  height: 24px;
  padding: 0;
  background: var(--cps-green-soft);
  color: var(--cps-green);
  font-size: 13px;
}

.status-cell.no {
  width: 24px;
  height: 24px;
  padding: 0;
  background: var(--cps-red-soft);
  color: var(--cps-red);
  font-size: 13px;
}

.status-cell.text {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-border);
  font-size: 11.5px;
}

tr.is-diff {
  background: rgba(245, 158, 11, 0.04) !important;
}

.empty-row {
  text-align: center;
  color: var(--vp-c-text-3);
  padding: 28px !important;
}

.matrix-footnote {
  margin-top: 14px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--vp-c-text-3);
}
</style>
