<template>
  <div id="openapi-signer" class="cps-tool-card">
    <div class="cps-tool-header">
      <div class="cps-tool-title">
        <span>CPX 事件签名演算</span>
        <span class="cps-tool-badge green">本地示例 · 不发送请求</span>
      </div>
      <button class="regen-btn" @click="refreshNonce">刷新时间戳和随机串</button>
    </div>

    <div class="cps-tool-body">
      <div class="signer-grid">
        <label class="s-field">
          <span>X-App-Id</span>
          <input v-model="appId" type="text" />
        </label>
        <label class="s-field">
          <span>X-Tenant-Id</span>
          <input v-model="tenantId" type="text" />
        </label>
        <label class="s-field">
          <span>X-Timestamp (秒)</span>
          <input v-model="timestamp" type="text" />
        </label>
        <label class="s-field">
          <span>X-Nonce</span>
          <input v-model="nonce" type="text" />
        </label>
        <label class="s-field">
          <span>X-Idempotency-Key</span>
          <input v-model="idempotencyKey" type="text" />
        </label>
        <label class="s-field">
          <span>公开演示密钥（固定）</span>
          <input readonly :value="demoKey" type="text" />
        </label>
      </div>

      <div class="s-row">
        <label class="s-field full">
          <span>请求路径（Endpoint）</span>
          <select v-model="endpoint">
            <option v-for="(_, path) in routes" :key="path" :value="path">POST {{ path }}</option>
          </select>
        </label>
      </div>

      <div class="s-row">
        <label class="s-field full">
          <span>测试 JSON · 仅用模拟数据，专用路径会覆盖 eventType</span>
          <textarea v-model="bodyText" rows="5" />
        </label>
      </div>

      <div class="output-block">
        <div class="out-head">
          <span>计算结果 <code>X-Signature</code>（HMAC-SHA256 / Base64）</span>
          <button class="copy-btn" :disabled="!signature" @click="copyCurl">{{ copied ? '已复制 curl' : '复制 Bash 示例' }}</button>
        </div>
        <div class="sig-val" role="status">{{ error || signature || '计算中…' }}</div>
        <pre class="curl-preview">{{ curlCommand }}</pre>
      </div>

      <div class="warn-tip">
        仅用于比对测试向量。按 <code>CpxEventCreateReqVO</code> 字段顺序、保留 null 值生成紧凑 JSON。示例使用本机地址与公开演示密钥。请勿提交真实数据或将此命令用于生产环境。部署时请核对实际 ObjectMapper 配置。
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'

const routes: Record<string, string> = {
  '/openapi/cpx/click': 'CLICK',
  '/openapi/cpx/event': '',
  '/openapi/cpx/impression': 'IMPRESSION',
  '/openapi/cpx/lead': 'LEAD',
  '/openapi/cpx/conversion': 'ACTION'
}
const fields = [
  'trackingId', 'taskId', 'platformCode', 'promotionMethod', 'eventType',
  'sourceEventId', 'idempotencyKey', 'memberId', 'clientIp', 'userAgent', 'eventTime', 'rawPayload'
]
const appId = ref('cpx-demo')
const tenantId = ref('1')
const timestamp = ref('')
const nonce = ref('')
const idempotencyKey = ref('tenant-1:mock:CPC:click-1')
const demoKey = 'demo_secret_do_not_use_in_prod'
const endpoint = ref('/openapi/cpx/click')
const bodyText = ref('{"taskId":10,"platformCode":"mock","promotionMethod":"CPC","eventType":"CLICK","sourceEventId":"click-1"}')
const normalized = ref('')
const signature = ref('')
const error = ref('')
const copied = ref(false)

function refreshNonce() {
  timestamp.value = String(Math.floor(Date.now() / 1000))
  nonce.value = Array.from(crypto.getRandomValues(new Uint8Array(12)), hex).join('')
}

function hex(b: number) {
  return b.toString(16).padStart(2, '0')
}

function eventBody() {
  const data = JSON.parse(bodyText.value)
  if (!data || typeof data !== 'object' || Array.isArray(data)
    || Object.keys(data).some(k => !fields.includes(k))) {
    throw Error('请使用 CPX 请求参数表中的字段。')
  }
  if (routes[endpoint.value]) data.eventType = routes[endpoint.value]
  if (!Number.isSafeInteger(data.taskId) || (data.memberId != null && !Number.isSafeInteger(data.memberId))
    || data.eventTime != null) {
    throw Error('本示例仅支持安全整数编号，请省略 eventTime。')
  }
  if (fields.some(k => k !== 'taskId' && k !== 'memberId' && data[k] != null && typeof data[k] !== 'string')
    || ['platformCode', 'promotionMethod', 'sourceEventId', 'eventType'].some(k => !data[k]?.trim())) {
    throw Error('请核对字符串字段与必填参数。')
  }
  return JSON.stringify(Object.fromEntries(fields.map(k => [k, data[k] ?? null])))
}

let revision = 0
async function updateSignature() {
  const current = ++revision
  signature.value = ''
  error.value = ''
  copied.value = false
  if (!window.crypto?.subtle) {
    error.value = '请用 HTTPS 或 localhost 打开演算器。'
    return
  }
  if (![appId.value, nonce.value, idempotencyKey.value].every(s => /^[\w.:-]+$/.test(s))
    || !/^\d+$/.test(tenantId.value) || !/^\d+$/.test(timestamp.value)) {
    error.value = '本示例需要数字租户和时间戳，其他请求头仅用字母、数字或 . _ : -。'
    return
  }
  try {
    normalized.value = eventBody()
    const lines = ['POST', endpoint.value, timestamp.value, nonce.value, tenantId.value, idempotencyKey.value]
    const enc = new TextEncoder()
    const digest = await crypto.subtle.digest('SHA-256', enc.encode(normalized.value))
    lines.push(Array.from(new Uint8Array(digest), hex).join(''))
    const key = await crypto.subtle.importKey(
      'raw', enc.encode(demoKey), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
    )
    const mac = await crypto.subtle.sign('HMAC', key, enc.encode(lines.join('\n')))
    if (current === revision) signature.value = btoa(String.fromCharCode(...new Uint8Array(mac)))
  } catch (e) {
    if (current === revision) error.value = e instanceof SyntaxError ? '请检查 JSON 格式。' : String(e)
  }
}

onMounted(refreshNonce)
watch([appId, tenantId, timestamp, nonce, idempotencyKey, endpoint, bodyText], updateSignature)

const curlCommand = computed(() => {
  if (!signature.value) return ''
  return `curl -X POST "http://127.0.0.1:48080${endpoint.value}" \\
  -H "Content-Type: application/json" \\
  -H "tenant-id: ${tenantId.value}" \\
  -H "X-App-Id: ${appId.value}" \\
  -H "X-Tenant-Id: ${tenantId.value}" \\
  -H "X-Timestamp: ${timestamp.value}" \\
  -H "X-Nonce: ${nonce.value}" \\
  -H "X-Idempotency-Key: ${idempotencyKey.value}" \\
  -H "X-Signature: ${signature.value}" \\
  -d '${normalized.value.replace(/'/g, "'\\''")}'`
})

async function copyCurl() {
  try {
    await navigator.clipboard.writeText(curlCommand.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = false
  }
}
</script>

<style scoped>
.regen-btn,
.copy-btn {
  padding: 5px 12px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.signer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 10px;
  margin-bottom: 10px;
}

.s-row {
  margin-bottom: 10px;
}

.s-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.s-field select,
.s-field input,
.s-field textarea {
  min-width: 0;
  width: 100%;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
}

.output-block {
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  background: var(--vp-c-bg);
  overflow: hidden;
  margin-top: 12px;
}

.out-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  background: var(--vp-c-bg-alt);
  border-bottom: 1px solid var(--vp-c-border);
  font-size: 12.5px;
  font-weight: 600;
}

.sig-val {
  padding: 10px 14px;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--cps-green);
  word-break: break-all;
  border-bottom: 1px dashed var(--vp-c-border);
}

.curl-preview {
  margin: 0;
  padding: 12px 14px;
  font-size: 12px;
  overflow-x: auto;
  color: var(--vp-c-text-1);
}

.warn-tip {
  margin-top: 10px;
  font-size: 12px;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
</style>
