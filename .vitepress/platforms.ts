// 以业务仓库 client/*VendorClient 的实现为准。仅列官网重点介绍的通道，不代表租户已获授权。
interface Channel {
  name: string
  code: string
  link: string
  anchor: string
  scope: string
  requirements: string
  abilities: string[]
  check: string
}

const taobao = '/platforms/taobao-and-shangou'
const retail = '/platforms/jd-and-pdd-and-vip'
const douyin = '/platforms/douyin-and-csj'
const local = '/platforms/meituan-and-didi'
const aggregator = '/platforms/vendor-aggregators'

export const platforms: Channel[] = [
  {
    name: '淘宝', code: 'official:taobao', link: taobao, anchor: 'taobao',
    scope: '淘宝 / 天猫', requirements: 'TOP 应用、推广位、物料与活动权限',
    abilities: ['搜索', '活动'], check: '此直连客户端不支持转链和查单。需另选已授权的聚合通道。'
  },
  {
    name: '京东', code: 'official:jd', link: retail, anchor: 'jd',
    scope: '京东联盟', requirements: '联盟应用、推广位、所用接口权限',
    abilities: ['搜索', '活动', '转链', '查单'], check: '自有订单与工具商代查的权限不同，核对查询模式。'
  },
  {
    name: '拼多多', code: 'official:pdd', link: retail, anchor: 'pdd',
    scope: '多多进宝', requirements: '应用授权、多多客推广位',
    abilities: ['搜索', '转链', '查单'], check: '保留搜索结果的 goods_sign，核对推广位授权状态。'
  },
  {
    name: '唯品会', code: 'official:vip', link: retail, anchor: 'vip',
    scope: '唯品会联盟', requirements: 'VOP 应用、联盟渠道权限',
    abilities: ['搜索', '转链', '查单'], check: '逐单核对商品明细及售后单号。'
  },
  {
    name: '抖音', code: 'official:douyin', link: douyin, anchor: 'douyin',
    scope: '精选联盟', requirements: '应用、推广授权及对应接口权限',
    abilities: ['搜索', '转链', '查单'], check: '分别验证商品、推广物料和订单明细。'
  },
  {
    name: '美团', code: 'official:meituan', link: local, anchor: 'meituan',
    scope: '本地生活券', requirements: '媒体应用、业务线及推广权限',
    abilities: ['搜索', '转链', '查单'], check: '按城市和业务线核验券、链接类型与订单。'
  },
  {
    name: '淘宝闪购', code: 'official:eleme', link: taobao, anchor: 'eleme',
    scope: '本地生活 / 饿了么', requirements: '本地生活权限、对应媒体推广位',
    abilities: ['搜索', '活动', '转链', '查单'], check: '核对商户与活动标识，单独验证订单回传。'
  },
  {
    name: '滴滴出行', code: 'official:didi', link: local, anchor: 'didi',
    scope: 'DUnion 出行活动', requirements: '联盟应用、活动 ID、推广位',
    abilities: ['转链', '查单'], check: '使用活动生成 H5 链接，不支持通用商品搜索。'
  }
]

export const vendors: Channel[] = [
  {
    name: '大淘客', code: 'dataoke', link: aggregator, anchor: 'dataoke',
    scope: '淘宝 / 京东 / 拼多多', requirements: '应用密钥和对应平台授权',
    abilities: ['搜索', '活动', '转链', '查单'], check: '淘宝活动与商品分别验证。京东查单需核对授权 Key。'
  },
  {
    name: '好单库', code: 'haodanku', link: aggregator, anchor: 'haodanku',
    scope: '淘宝 / 京东 / 拼多多 / 唯品会 / 淘宝闪购', requirements: '接口密钥和联盟账号授权',
    abilities: ['搜索', '活动', '转链', '查单'], check: '闪购客户端只做转链、查单和检测，不含商品库搜索。'
  },
  {
    name: '订单侠', code: 'dingdanxia', link: aggregator, anchor: 'dingdanxia',
    scope: '淘宝 / 京东 / 拼多多 / 唯品会', requirements: '接口密钥、联盟授权和推广位',
    abilities: ['搜索', '转链', '查单'], check: '按目标平台核对链接解析与订单字段。'
  },
  {
    name: '聚推客', code: 'jutuike', link: aggregator, anchor: 'jutuike',
    scope: '生活服务等活动（union）', requirements: '接口密钥、可推广活动',
    abilities: ['活动', '转链', '查单'], check: '查询活动列表，核对活动 ID 与 sid 回传。'
  },
  {
    name: '穿山甲', code: 'csj', link: douyin, anchor: 'csj',
    scope: '抖音电商', requirements: '媒体应用及电商联盟接口权限',
    abilities: ['搜索', '转链', '查单'], check: '能查单不代表已获搜索、转链权限。'
  }
]
