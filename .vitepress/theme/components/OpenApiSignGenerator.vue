<template>
  <div id="openapi-signer" class="cps-tool-card">
    <div class="cps-tool-header">
      <div class="cps-tool-title">
        <span>🔐 服务间 OpenAPI 6 请求头与 HMAC-SHA256 签名演示器</span>
        <span class="cps-tool-badge green">纯本地浏览器演算</span>
      </div>
      <button class="regen-btn" @click="refreshNonce">刷新 Timestamp / Nonce</button>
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
          <span>测试 AppSecret（切勿填生产密钥）</span>
          <input v-model="appSecret" type="text" />
        </label>
      </div>

      <div class="s-row">
        <label class="s-field full">
          <span>请求路径（Endpoint）</span>
          <input v-model="endpoint" type="text" />
        </label>
      </div>

      <div class="s-row">
        <label class="s-field full">
          <span>JSON 请求体（Body）</span>
          <textarea v-model="bodyText" rows="3" />
        </label>
      </div>

      <div class="output-block">
        <div class="out-head">
          <span>计算结果 <code>X-Signature</code>（HMAC-SHA256 Hex）</span>
          <button class="copy-btn" @click="copyCurl">{{ copied ? '✅ 已复制 curl' : '复制 curl 调试命令' }}</button>
        </div>
        <div class="sig-val">{{ signature || '计算中...' }}</div>
        <pre class="curl-preview">{{ curlCommand }}</pre>
      </div>

      <div class="warn-tip">
        ⚠️ 本工具仅在本地浏览器演示 Agentic 生态 OpenAPI 6 请求头规范（<code>X-App-Id</code> / <code>X-Tenant-Id</code> / <code>X-Timestamp</code> / <code>X-Nonce</code> / <code>X-Signature</code> / <code>X-Idempotency-Key</code>），不会向外部发送任何数据；生产签名拼接顺序请以服务端 <code>OpenApiSignatureVerifier</code> 为准。
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'

const appId = ref('agentic-token-hub-demo')
const tenantId = ref('1')
const timestamp = ref('1765200000')
const nonce = ref('n_demo8k2p')
const idempotencyKey = ref('idem_20261208_001')
const appSecret = ref('demo_secret_do_not_use_in_prod')
const endpoint = ref('http://127.0.0.1:48080/openapi/cps/rebate/balance')
const bodyText = ref('{"sourceSystem":"AgenticTokenHub","sourceOrderId":"EX-20261208-001"}')
const signature = ref('')
const copied = ref(false)

function refreshNonce() {
  timestamp.value = String(Math.floor(Date.now() / 1000))
  nonce.value = `n_${Math.random().toString(36).slice(2, 10)}`
  idempotencyKey.value = `idem_${Date.now()}`
}

async function computeHmacHex(secret: string, payload: string): Promise<string> {
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    return ''
  }
  const enc = new TextEncoder()
  const key = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const buf = await window.crypto.subtle.sign('HMAC', key, enc.encode(payload))
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

async function updateSignature() {
  const canonical = [
    appId.value,
    tenantId.value,
    timestamp.value,
    nonce.value,
    idempotencyKey.value,
    bodyText.value.trim()
  ].join('\n')
  signature.value = await computeHmacHex(appSecret.value, canonical)
}

onMounted(() => {
  updateSignature()
})

watch([appId, tenantId, timestamp, nonce, idempotencyKey, appSecret, bodyText], () => {
  updateSignature()
})

const curlCommand = computed(() => {
  return `curl -X POST "${endpoint.value}" \\
  -H "Content-Type: application/json" \\
  -H "X-App-Id: ${appId.value}" \\
  -H "X-Tenant-Id: ${tenantId.value}" \\
  -H "X-Timestamp: ${timestamp.value}" \\
  -H "X-Nonce: ${nonce.value}" \\
  -H "X-Idempotency-Key: ${idempotencyKey.value}" \\
  -H "X-Signature: ${signature.value}" \\
  -d '${bodyText.value.replace(/'/g, "'\\''")}'`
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
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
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

.s-field input,
.s-field textarea {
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
  color: var(--vp-c-text-3);
  line-height: 1.6;
}
</style>
