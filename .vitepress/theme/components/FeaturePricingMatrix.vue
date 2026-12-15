<template>
  <div class="cps-pricing-wrapper">
    <!-- 三档版本价格卡片 -->
    <div v-if="showCards" class="cps-plan-grid">
      <!-- 开源社区版 -->
      <div class="cps-plan-card">
        <div class="cps-plan-head">
          <div class="cps-plan-badge community">个人学习 · 开源体验</div>
          <h3>开源社区版</h3>
          <p class="cps-plan-desc">适合个人开发者学习架构、技术研究与非商业原型评估</p>
        </div>
        <div class="cps-plan-price">
          <span class="price-main">¥0</span>
          <span class="price-unit">/ 永久免费</span>
        </div>
        <div class="cps-plan-notice warn">
          ⚠️ 仅限个人学习与技术研究，<strong>不可商用</strong>
        </div>
        <ul class="cps-plan-list">
          <li><span class="ic ok">✓</span> 全套前后端开源源码（Java 25 + Vue 3.5 + UniApp）</li>
          <li><span class="ic ok">✓</span> 8 大平台 × 5 大供应商双通道与返利工具箱</li>
          <li><span class="ic ok">✓</span> 6 级返利、分销、可信归因与资金安全台账</li>
          <li><span class="ic ok">✓</span> Spring AI 2.0 能力中心、24 模型与 25 MCP Tools</li>
          <li><span class="ic ok">✓</span> 开源仓库 Issue 反馈与免费微信技术交流群</li>
          <li class="muted"><span class="ic no">✗</span> 不可用于公网商业运营与盈利变现</li>
          <li class="muted"><span class="ic no">✗</span> 不可闭源分发，须保留官方版权与协议声明</li>
        </ul>
        <div class="cps-plan-actions">
          <a
            class="cps-plan-btn secondary"
            href="https://github.com/zhuangpengLI/AgenticCPS"
            target="_blank"
            rel="noopener noreferrer"
          >
            ⭐ 获取开源源码
          </a>
          <a class="cps-plan-sublink" href="#feature-matrix">查看完整 {{ totalCount }} 项功能对比 ↓</a>
        </div>
      </div>

      <!-- 商业授权版（主推） -->
      <div class="cps-plan-card featured">
        <div class="cps-plan-ribbon">🔥 站长推荐 · 性价比首选</div>
        <div class="cps-plan-head">
          <div class="cps-plan-badge pro">正式商用 · 闭源二开</div>
          <h3>商业授权版</h3>
          <p class="cps-plan-desc">面向一人公司、返利运营团队与中小 AI 导购创业项目</p>
        </div>
        <div class="cps-plan-price">
          <span class="price-main highlight">¥888</span>
          <span class="price-unit">/ 年</span>
        </div>
        <div class="cps-plan-notice good">
          💡 折合低至 <strong>¥2.4 / 天</strong> · 零佣金抽成 · 私有化独立部署
        </div>
        <ul class="cps-plan-list">
          <li><span class="ic ok">✓</span> <strong>包含开源社区版全部 10 大业务模块能力</strong></li>
          <li><span class="ic ok">✓</span> <strong>正式商业运营授权</strong>（允许公网商用与盈利变现）</li>
          <li><span class="ic ok">✓</span> <strong>闭源二次开发授权</strong>（免除 AGPL-3.0 传染开源义务）</li>
          <li><span class="ic ok">✓</span> <strong>允许去除官方版权标识</strong>，自由定制品牌 Logo 与界面</li>
          <li><span class="ic ok">✓</span> 授权期内持续同步主线版本更新、接口适配与安全补丁</li>
          <li><span class="ic ok">✓</span> 部署排错协助 + 优先技术答疑 + 知识星球实战资料指引</li>
          <li><span class="ic ok">✓</span> 支持开具正规软件服务发票，数据与收益 100% 自主掌控</li>
        </ul>
        <div class="cps-plan-actions">
          <a class="cps-plan-btn primary" href="#contact-sales">💬 联系客服开通商业版</a>
          <a class="cps-plan-sublink" href="#feature-matrix">查看完整 {{ totalCount }} 项功能对比 ↓</a>
        </div>
      </div>

      <!-- 企业旗舰 / 买断定制版 -->
      <div class="cps-plan-card enterprise">
        <div class="cps-plan-head">
          <div class="cps-plan-badge ent">源码买断 · 企业定制</div>
          <h3>企业旗舰 / 买断版</h3>
          <p class="cps-plan-desc">面向规模化企业、MCN 机构与需要专属定制交付的团队</p>
        </div>
        <div class="cps-plan-price">
          <span class="price-main custom">咨询客服</span>
          <span class="price-unit">/ 买断或按需报价</span>
        </div>
        <div class="cps-plan-notice ent">
          🏢 支持 <strong>一次性源码永久买断</strong> 或按里程碑深度定制开发
        </div>
        <ul class="cps-plan-list">
          <li><span class="ic ok">✓</span> <strong>包含商业授权版全部权益与全量源码交付</strong></li>
          <li><span class="ic ok">✓</span> <strong>源码永久商业买断授权</strong>（无续费顾虑，支持多主体/多域名）</li>
          <li><span class="ic ok">✓</span> <strong>专属定制开发</strong>（AI 购物 Agent、新电商平台适配器等）</li>
          <li><span class="ic ok">✓</span> <strong>行业 App / 小程序模板定制</strong>（商家版、物业版、私域商城等）</li>
          <li><span class="ic ok">✓</span> 生产高可用架构调优、安全基线审查与压测支持</li>
          <li><span class="ic ok">✓</span> 1 对 1 专属架构师对接、团队源码培训与企业级 SLA 保障</li>
          <li><span class="ic ok">✓</span> 签署正式商业授权/定制合同，支持对公转账与增值税专票</li>
        </ul>
        <div class="cps-plan-actions">
          <a class="cps-plan-btn gold" href="#contact-sales">🤝 咨询买断与企业定制</a>
          <a class="cps-plan-sublink" href="#custom-services">查看定制与增值服务 ↓</a>
        </div>
      </div>
    </div>

    <!-- 完整功能与版本对比矩阵 -->
    <div id="feature-matrix" class="cps-tool-card">
      <div class="cps-tool-header">
        <div class="cps-tool-title">
          <span>📋 {{ matrixTitle }}</span>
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
            type="text"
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
            :class="{ active: activeCategory === 'all' }"
            @click="activeCategory = 'all'"
          >
            全部模块 ({{ totalCount }})
          </button>
          <button
            v-for="cat in categories"
            :key="cat.id"
            class="chip"
            :class="{ active: activeCategory === cat.id }"
            @click="activeCategory = cat.id"
          >
            {{ cat.icon }} {{ cat.name }} ({{ cat.items.length }})
          </button>
        </div>

        <div class="matrix-tip-bar">
          <span>💡 提示：鼠标悬停或点击任意功能项右侧的 <span class="q-badge-inline">?</span> 图标，可展开该功能的场景说明与技术要点。</span>
          <span class="match-count">当前展示 <strong>{{ matchedCount }}</strong> / {{ totalCount }} 项</span>
        </div>

        <!-- 分类对比表 -->
        <div class="table-wrap">
          <table class="f-table">
            <thead>
              <tr>
                <th style="width: 150px;">功能分类</th>
                <th style="min-width: 210px;">功能项与详细说明</th>
                <th class="col-plan">
                  <div>开源社区版</div>
                  <div class="th-sub">¥0 · 不可商用</div>
                </th>
                <th class="col-plan col-pro">
                  <div>商业授权版</div>
                  <div class="th-sub">¥888 / 年</div>
                </th>
                <th class="col-plan">
                  <div>企业旗舰 / 买断版</div>
                  <div class="th-sub">咨询客服</div>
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
                    <div class="cat-icon">{{ group.icon }}</div>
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
                    <span class="status-cell" :class="cellClass(item.enterprise)">
                      {{ cellLabel(item.enterprise) }}
                    </span>
                  </td>
                </tr>
              </template>
              <tr v-if="filteredGroups.length === 0">
                <td colspan="5" class="empty-row">
                  未匹配到符合条件的功能项，请清空关键词或切换分类查看。
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="matrix-footnote">
          说明：开源社区版包含完整核心业务与 AI 模块源码，供个人学习、技术研究与非商业演示使用（不可商用）；商业授权版（¥888/年）与企业旗舰/买断版在全套功能基础上，提供合规商用授权、闭源二开权利、去版权、持续更新护航与专属定制交付。
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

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
  enterprise: CellValue
}

interface FeatureCategory {
  id: string
  icon: string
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
    icon: '🔌',
    name: '电商与本地生活渠道',
    items: [
      {
        id: 'p-taobao',
        name: '淘宝 / 天猫联盟',
        desc: '支持 TOP 官方直连与大淘客/好单库/订单侠聚合接入',
        tip: '覆盖商品搜索、淘口令解析、高佣转链、官方活动与增量订单同步，支持 RID/SID 归因。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-jd',
        name: '京东联盟',
        desc: '支持 JOS 官方直连（三模式转链+远程 PID）与三家聚合商',
        tip: '包含京粉精选、查券比价、官方活动拉取、礼金与明细订单同步，成长期可平滑切官方直连。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-pdd',
        name: '拼多多多多客',
        desc: '支持官方 DDK 直连与大淘客/好单库/订单侠免保证金通道',
        tip: '个人冷启动无需企业营业执照与高额保证金，先走聚合商跑通，成长期热切官方直连。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-vip',
        name: '唯品会品牌特卖',
        desc: '内置 VOP 2.0 官方 SDK，同时兼容好单库/订单侠聚合',
        tip: '免软著免保证金，适合品牌折扣与高客单女装美妆类目推广。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-douyin',
        name: '抖音电商（百应 / 穿山甲）',
        desc: '支持抖音百应官方直连与低门槛穿山甲（CSJ）电商联盟',
        tip: '支持抖音商品检索、高佣转链/抖口令、28733 协议订单明细与官方活动接口。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-meituan',
        name: '美团联盟本地生活',
        desc: '覆盖外卖、闪购与到店吃喝玩乐，兼容 Shepherd 官方与聚推客',
        tip: '支持外卖红包、团购会场自动转链、小程序唤起及高频复购场景。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-eleme',
        name: '淘宝闪购 / 饿了么',
        desc: '官方 TOP 直连与好单库/聚推客容灾备份，支持 SID 归因',
        tip: '自动同步淘宝闪购/饿了么官方活动卡片并生成会员专属归因推广链接。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-didi',
        name: '滴滴出行（仓内 DUnion SDK）',
        desc: '内置加固 DUnion Java SDK，覆盖打车、加油与代驾活动',
        tip: '支持 H5/小程序路径/海报转链、订单同步与后台归因诊断；全平台商品搜券自动跳过。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'p-dual',
        name: '5 大聚合商双通道与主备热切换',
        desc: '大淘客/好单库/订单侠/聚推客/穿山甲与官方直连自由编排',
        tip: '平台适配器与供应商客户端双层解耦，单通道限流或波动时自动兜底补量，保障业务连续性。',
        tag: '核心架构',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'onboarding',
    icon: '⚙️',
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
        desc: '主备通道切换后秒级生效，无需重启后端服务',
        tip: '发布动作绑定数据库事务并自动清理多租户缓存，确保集群路由状态一致。',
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
        tip: '使用 EncryptTypeHandler 落库保护，编辑留空默认保留原密钥且绝不输出明文日志。',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'toolbox',
    icon: '🧰',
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
        tip: '默认严格走计划测算流程，不直接触发无确认资金发放，杜绝误发资损。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 't-handoff',
        name: 'CPS → AI 推广草稿一键联动',
        desc: '工具箱或选品页一键推送商品卖点至 AI 写作生成带货文案',
        tip: '通过 ai-handoff 自动带入券后价与推广链接，秒出微信群、朋友圈、小红书种草文案。',
        tag: 'AI 提效',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'selection',
    icon: '🎯',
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
        tip: '对应 cps_find_resonance_goods，快速锁定真正起量的全网爆款。',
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
    icon: '💰',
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
        tip: '从根源消除浮点数精度漂移和四舍五入对账差错。',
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
    icon: '🛡️',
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
        tip: '支持提现门槛、手续费策略与多状态追踪，杜绝重复打款。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'f-migration',
        name: '资产迁移十类预检门禁',
        desc: '老账户迁移 V2 统一台账前按租户自动执行十类一致性风险预检',
        tip: '覆盖重复键、NULL 对账、孤儿流水等核验，确保期初余额 100% 账实相符。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'f-auth',
        name: '服务端可信身份上下文防越权',
        desc: '会员端接口强制取服务端登录态，彻底忽略客户端传参 memberId/userId',
        tip: '结合全库 tenant_id 多租户隔离，杜绝水平越权查账或伪造身份转链。',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'ai-center',
    icon: '🧠',
    name: 'AI 能力中心与 24 模型',
    items: [
      {
        id: 'a-models',
        name: '24 个国内外主流 AI 模型统一接入',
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
    icon: '🎬',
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
    icon: '🤖',
    name: 'MCP 协议与 Agentic 生态',
    items: [
      {
        id: 'c-server',
        name: '内置 CPS MCP Server（25 个结构化工具）',
        desc: '暴露 /sse 端点，支持 Claude / Cursor / Codex 及自研 Agent 原生接入',
        tip: '覆盖搜券、比价、选品、转链、CPX 任务与只读余额查询等 25 个分级工具。',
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
        desc: '对话内资产域工具严格只读，真实扣款/提现/兑换只能经确定性 UI 与 Saga 执行',
        tip: '从架构底层杜绝大模型幻觉触发非法提现或余额篡改。',
        community: true,
        commercial: true,
        enterprise: true
      },
      {
        id: 'c-openapi',
        name: '标准化 OpenAPI（6 请求头 HMAC + 幂等）',
        desc: '供外部商城、社区或三方系统低耦合接入商品、归因与事件上报',
        tip: '强制校验 X-App-Id、X-Tenant-Id、X-Timestamp、X-Nonce、X-Idempotency-Key 与 X-Signature。',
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
    icon: '🚀',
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
        desc: '支持 Windows/Linux/macOS 生成离线归集包，2C4G 服务器即可一键拉起',
        tip: '内置 MySQL 8、Redis、后端与前后端 Nginx 编排脚本，10 分钟跑通。',
        community: true,
        commercial: true,
        enterprise: true
      }
    ]
  },
  {
    id: 'licensing',
    icon: '👑',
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
        tip: '开源社区版明确不可商用；正式上线盈利或商业化运营须获取商业授权版或买断版授权。',
        tag: '核心差异',
        community: false,
        commercial: true,
        enterprise: true
      },
      {
        id: 'l-closed',
        name: '闭源二次开发权（免除 AGPL 传染）',
        desc: '二次开发代码无需对外开源，保护自身商业逻辑与定制资产',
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
        tip: '开源版须保留原始版权与协议声明；商业版与旗舰版可完全替换为自有品牌。',
        community: false,
        commercial: true,
        enterprise: true
      },
      {
        id: 'l-zero-fee',
        name: '零平台佣金抽成 · 100% 数据主权',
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
        tip: '商业版在授权期内享受主线持续更新与升级指引；企业旗舰版支持专属版本升级护航。',
        community: '公开仓库同步',
        commercial: '授权期内同步',
        enterprise: '专属升级护航'
      },
      {
        id: 'l-support',
        name: '部署指导与技术支持服务',
        desc: '覆盖服务器环境搭建、通道配置排错与升级迁移支持',
        tip: '商业版享群主/售后优先响应与部署排错协助；企业旗舰版配 1 对 1 专属架构师与 SLA 保障。',
        community: '交流群互助',
        commercial: '优先答疑+部署协助',
        enterprise: '1对1专属架构师+SLA'
      },
      {
        id: 'l-buyout',
        name: '源码永久买断与多主体/多域名授权',
        desc: '一次性买断永久商业授权，支持集团多主体、多项目复用部署',
        tip: '商业授权版为单主体按年授权（¥888/年）；需永久买断或多主体部署请咨询客服。',
        community: false,
        commercial: '单主体 / 按年',
        enterprise: '永久买断 / 多主体'
      },
      {
        id: 'l-custom',
        name: '专属定制开发、对公合同与增值税发票',
        desc: '支持新平台适配器、AI 购物 Agent、行业 App 模板定制及正式商务签约',
        tip: '商业版支持开具软件服务发票；企业旗舰版支持对公转账、定制合同、专票与团队源码培训。',
        community: false,
        commercial: '支持开票',
        enterprise: '合同+专票+定制交付'
      }
    ]
  }
]

const totalCount = computed(() =>
  categories.reduce((sum, c) => sum + c.items.length, 0)
)

function isDiffRow(item: FeatureItem): boolean {
  return !(
    item.community === item.commercial && item.commercial === item.enterprise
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

/* 三档价格卡片 */
.cps-plan-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-bottom: 36px;
  align-items: stretch;
}

@media (max-width: 960px) {
  .cps-plan-grid {
    grid-template-columns: 1fr;
  }
}

.cps-plan-card {
  position: relative;
  border: 1px solid var(--vp-c-border);
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
  padding: 26px 22px 22px;
  display: flex;
  flex-direction: column;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.cps-plan-card:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 14px 32px -10px rgba(79, 70, 229, 0.18);
}

.cps-plan-card.featured {
  border: 2px solid var(--vp-c-brand-1);
  background: linear-gradient(180deg, var(--vp-c-brand-soft) 0%, var(--vp-c-bg-soft) 28%);
  box-shadow: 0 14px 36px -10px rgba(99, 102, 241, 0.26);
}

.cps-plan-card.enterprise {
  border-color: var(--cps-gold-bright);
  background: linear-gradient(180deg, var(--cps-gold-soft) 0%, var(--vp-c-bg-soft) 26%);
}

.cps-plan-ribbon {
  position: absolute;
  top: -13px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #6366f1 0%, #7c3aed 100%);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 999px;
  white-space: nowrap;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.4);
}

.cps-plan-badge {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
  margin-bottom: 10px;
}

.cps-plan-badge.community {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-border);
}

.cps-plan-badge.pro {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  border: 1px solid var(--vp-c-brand-1);
}

.cps-plan-badge.ent {
  background: var(--cps-gold-soft);
  color: var(--cps-gold);
  border: 1px solid var(--cps-gold-bright);
}

.cps-plan-head h3 {
  margin: 0 0 6px !important;
  font-size: 21px;
  font-weight: 800;
  border: none !important;
  padding: 0 !important;
  color: var(--vp-c-text-1);
}

.cps-plan-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  min-height: 40px;
}

.cps-plan-price {
  margin: 18px 0 12px;
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.price-main {
  font-size: 36px;
  font-weight: 900;
  line-height: 1.1;
  color: var(--vp-c-text-1);
  letter-spacing: -0.02em;
}

.price-main.highlight {
  background: linear-gradient(120deg, #4f46e5, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.dark .price-main.highlight {
  background: linear-gradient(120deg, #818cf8, #c084fc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.price-main.custom {
  font-size: 30px;
  color: var(--cps-gold);
}

.price-unit {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.cps-plan-notice {
  font-size: 12.5px;
  line-height: 1.5;
  padding: 8px 11px;
  border-radius: 10px;
  margin-bottom: 16px;
}

.cps-plan-notice.warn {
  background: var(--cps-red-soft);
  color: var(--cps-red);
}

.cps-plan-notice.good {
  background: var(--cps-green-soft);
  color: var(--cps-green);
}

.cps-plan-notice.ent {
  background: var(--cps-gold-soft);
  color: var(--cps-gold);
}

.cps-plan-list {
  list-style: none !important;
  padding: 0 !important;
  margin: 0 0 22px !important;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.cps-plan-list li {
  margin: 0 !important;
  font-size: 13px;
  line-height: 1.55;
  color: var(--vp-c-text-1);
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.cps-plan-list li.muted {
  color: var(--vp-c-text-3);
}

.ic {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
  margin-top: 2px;
}

.ic.ok {
  background: var(--cps-green-soft);
  color: var(--cps-green);
}

.ic.no {
  background: var(--cps-red-soft);
  color: var(--cps-red);
}

.cps-plan-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.cps-plan-btn {
  width: 100%;
  text-align: center;
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none !important;
  transition: transform 0.2s ease, opacity 0.2s ease, box-shadow 0.2s ease;
}

.cps-plan-btn:hover {
  transform: translateY(-1px);
  opacity: 0.95;
}

.cps-plan-btn.primary {
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 65%, #7c3aed 100%);
  color: #ffffff !important;
  box-shadow: 0 6px 18px rgba(99, 102, 241, 0.35);
}

.cps-plan-btn.gold {
  background: linear-gradient(135deg, #d97706 0%, #f59e0b 100%);
  color: #ffffff !important;
  box-shadow: 0 6px 16px rgba(217, 119, 6, 0.3);
}

.cps-plan-btn.secondary {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1) !important;
  border: 1px solid var(--vp-c-border);
}

.cps-plan-sublink {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none !important;
}

.cps-plan-sublink:hover {
  text-decoration: underline !important;
}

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
  width: 230px;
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
  background: var(--vp-c-brand-1);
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
  overflow-x: auto;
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
  background: var(--vp-c-brand-soft) !important;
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

.cat-icon {
  font-size: 20px;
  margin-bottom: 4px;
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
  width: 17px;
  height: 17px;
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
  white-space: nowrap;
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
