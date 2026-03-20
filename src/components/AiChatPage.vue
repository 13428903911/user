<template>
  <div class="qwen-page">
    <div class="qwen-shell">
      <header class="qwen-header">
        <div class="qwen-brand">
          <v-icon icon="mdi-robot-happy-outline" size="24" />
          <span>AI 对话</span>
        </div>
        <div class="qwen-actions">
          <v-btn size="small" variant="text" @click="goHome">返回主页</v-btn>
          <v-btn size="small" variant="text" :disabled="sending" @click="clearChat">清空</v-btn>
        </div>
      </header>

      <main class="qwen-main" ref="listEl">
        <div v-if="messages.length === 0" class="empty-tip">
          <h2>有什么可以帮你？</h2>
          <p>基于通义千问，支持多轮对话。</p>
        </div>

        <div v-for="(m, i) in messages" :key="i" class="msg" :class="m.role">
          <div class="avatar">{{ m.role === 'user' ? '我' : 'AI' }}</div>
          <div class="bubble">{{ m.content }}</div>
        </div>

        <div v-if="sending" class="msg assistant">
          <div class="avatar">AI</div>
          <div class="bubble loading-bubble">
            <v-progress-circular size="16" width="2" indeterminate class="mr-2" />
            <span>思考中...</span>
          </div>
        </div>
      </main>

      <footer class="qwen-input-wrap">
        <v-textarea
          v-model="input"
          auto-grow
          rows="2"
          max-rows="7"
          variant="outlined"
          hide-details
          :disabled="sending"
          placeholder="给 AI 发消息（Enter 发送，Shift+Enter 换行）"
          @keydown="onKeydown"
          bg-color="#ffffff"
        />
        <div class="send-row">
          <v-btn
            :loading="sending"
            :disabled="sending || !input.trim()"
            color="#615ced"
            variant="flat"
            @click="send"
          >
            发送
          </v-btn>
        </div>
      </footer>
    </div>

    <v-snackbar v-model="snackbar" color="error" :timeout="2500">
      {{ snackbarText }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { nextTick, ref } from 'vue';

const input = ref('');
const sending = ref(false);
const messages = ref([]);
const listEl = ref(null);
const snackbar = ref(false);
const snackbarText = ref('');
let abortController = null;

function goHome() {
  const u = new URL(window.location.href);
  u.searchParams.delete('page');
  const q = u.searchParams.toString();
  window.location.href = u.pathname + (q ? `?${q}` : '') + u.hash;
}

function clearChat() {
  if (abortController) abortController.abort();
  abortController = null;
  messages.value = [];
  input.value = '';
  sending.value = false;
}

function onKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    send();
  }
}

function scrollToBottom() {
  const el = listEl.value;
  if (!el) return;
  el.scrollTop = el.scrollHeight;
}

async function send() {
  const text = input.value.trim();
  if (!text || sending.value) return;

  messages.value.push({ role: 'user', content: text });
  input.value = '';
  sending.value = true;
  await nextTick();
  scrollToBottom();

  try {
    const endpoint =
      import.meta.env.VITE_QWEN_ENDPOINT ||
      'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions';
    const apiKey = import.meta.env.VITE_QWEN_API_KEY;
    const model = import.meta.env.VITE_QWEN_MODEL || 'qwen-plus';
    if (!apiKey) throw new Error('未配置 VITE_QWEN_API_KEY（请在 .env.local 中填写）');

    abortController = new AbortController();
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: messages.value.map((m) => ({ role: m.role, content: m.content })),
        stream: false,
      }),
      signal: abortController.signal,
    });

    const raw = await response.text();
    let data = {};
    try {
      data = raw ? JSON.parse(raw) : {};
    } catch {
      data = {};
    }
    if (!response.ok) {
      throw new Error(data?.error?.message || `请求失败(${response.status})`);
    }

    const reply = data?.choices?.[0]?.message?.content || '没有拿到回复内容';
    messages.value.push({ role: 'assistant', content: reply });
    await nextTick();
    scrollToBottom();
  } catch (error) {
    snackbarText.value = error?.message || '请求失败';
    snackbar.value = true;
  } finally {
    sending.value = false;
    abortController = null;
  }
}
</script>

<style scoped>
.qwen-page {
  min-height: 100vh;
  background: #f5f6fb;
  padding: 20px;
  color: #111827;
}

.qwen-shell {
  max-width: 980px;
  margin: 0 auto;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
  background: #fff;
  display: flex;
  flex-direction: column;
  height: calc(100vh - 40px);
}

.qwen-header {
  height: 60px;
  border-bottom: 1px solid #eceff3;
  padding: 0 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.qwen-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
}

.qwen-main {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: #fbfcff;
}

.empty-tip {
  text-align: center;
  color: #6b7280;
  margin-top: 80px;
}

.msg {
  display: flex;
  gap: 10px;
  margin-bottom: 14px;
}

.avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  background: #eef2ff;
  color: #4338ca;
  flex-shrink: 0;
}

.bubble {
  max-width: 78%;
  padding: 10px 12px;
  border-radius: 12px;
  line-height: 1.55;
  white-space: pre-wrap;
  border: 1px solid #e5e7eb;
  background: #fff;
}

.msg.user {
  flex-direction: row-reverse;
}

.msg.user .avatar {
  background: #4f46e5;
  color: #fff;
}

.msg.user .bubble {
  background: #615ced;
  border-color: #615ced;
  color: #fff;
}

.loading-bubble {
  display: flex;
  align-items: center;
}

.qwen-input-wrap {
  border-top: 1px solid #eceff3;
  padding: 12px;
  background: #fff;
}

.send-row {
  margin-top: 10px;
  display: flex;
  justify-content: flex-end;
}
</style>
