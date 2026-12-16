<template>
  <v-card class="hotnews-card" variant="tonal" rounded="xl">
    <div class="hotnews-header">
      <div class="hotnews-heading">
        <span class="hotnews-heading-icon">
          <v-icon icon="mdi-fire" size="17" />
        </span>
        <span class="hotnews-heading-text">热点新闻</span>
      </div>
      <button
        class="hotnews-refresh"
        type="button"
        :class="{ 'is-loading': loading }"
        aria-label="刷新热点新闻"
        title="刷新热点新闻"
        @click="loadNews(true)"
      >
        <v-icon icon="mdi-refresh" size="17" />
      </button>
    </div>

    <div class="hotnews-list">
      <template v-if="loading && !newsList.length">
        <div v-for="n in 6" :key="n" class="hotnews-skeleton">
          <span class="skeleton-rank"></span>
          <span class="skeleton-line" :style="{ width: `${58 + ((n * 13) % 30)}%` }"></span>
        </div>
      </template>

      <template v-else>
        <a
          v-for="(item, index) in newsList"
          :key="`${index}-${item.title}`"
          class="hotnews-item"
          :href="item.link || sourceLink"
          target="_blank"
          rel="noopener noreferrer"
          :title="item.title"
        >
          <span class="hotnews-rank" :class="rankClass(index)">{{ index + 1 }}</span>
          <span class="hotnews-item-title">{{ item.title }}</span>
          <span class="hotnews-heat">{{ formatHot(item.hot) }}</span>
        </a>
      </template>
    </div>

    <div class="hotnews-footer">
      <a class="hotnews-source" :href="sourceLink" target="_blank" rel="noopener noreferrer">{{ sourceName }}</a>
      <span class="hotnews-update">{{ statusText }}</span>
    </div>
  </v-card>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const API_URL = 'https://60s.viki.moe/v2/weibo'
const SOURCE_URL = 'https://s.weibo.com/top/summary?cate=realtimehot'
const CACHE_KEY = 'zaiyong_hot_news_v1'
const CACHE_TTL = 5 * 60 * 1000

// 接口不可用时展示的离线热榜
const FALLBACK_NEWS = [
  { title: '特朗普突然结束发言说我要走了', hot: 1111734, link: 'https://s.weibo.com/weibo?q=%E7%89%B9%E6%9C%97%E6%99%AE%E7%AA%81%E7%84%B6%E7%BB%93%E6%9D%9F%E5%8F%91%E8%A8%80%E8%AF%B4%E6%88%91%E8%A6%81%E8%B5%B0%E4%BA%86' },
  { title: '中美元首达成重要共识', hot: 813732, link: 'https://s.weibo.com/weibo?q=%E4%B8%AD%E7%BE%8E%E5%85%83%E9%A6%96%E8%BE%BE%E6%88%90%E9%87%8D%E8%A6%81%E5%85%B1%E8%AF%86' },
  { title: '三个始终有利于为智能技术发展明方向', hot: 612145, link: 'https://s.weibo.com/weibo?q=%E4%B8%89%E4%B8%AA%E5%A7%8B%E7%BB%88%E6%9C%89%E5%88%A9%E4%BA%8E%E4%B8%BA%E6%99%BA%E8%83%BD%E6%8A%80%E6%9C%AF%E5%8F%91%E5%B1%95%E6%98%8E%E6%96%B9%E5%90%91' },
  { title: '复联5遭差评', hot: 313858, link: 'https://s.weibo.com/weibo?q=%E5%A4%8D%E8%81%945%E9%81%AD%E5%B7%AE%E8%AF%84' },
  { title: '12306回应铁路小站只停靠1分钟', hot: 293733, link: 'https://s.weibo.com/weibo?q=12306%E5%9B%9E%E5%BA%94%E9%93%81%E8%B7%AF%E5%B0%8F%E7%AB%99%E5%8F%AA%E5%81%9C%E9%9D%A01%E5%88%86%E9%92%9F' },
  { title: '张家齐把鲁豫说哭了', hot: 289364, link: 'https://s.weibo.com/weibo?q=%E5%BC%A0%E5%AE%B6%E9%BD%90%E6%8A%8A%E9%B2%81%E8%B1%AB%E8%AF%B4%E5%93%AD%E4%BA%86' },
  { title: '贝儿刚出道就官宣跨年晚会', hot: 287921, link: 'https://s.weibo.com/weibo?q=%E8%B4%9D%E5%84%BF%E5%88%9A%E5%87%BA%E9%81%93%E5%B0%B1%E5%AE%98%E5%AE%A3%E8%B7%A8%E5%B9%B4%E6%99%9A%E4%BC%9A' },
  { title: '退出全国统一黑羽绒服群聊', hot: 283993, link: 'https://s.weibo.com/weibo?q=%E9%80%80%E5%87%BA%E5%85%A8%E5%9B%BD%E7%BB%9F%E4%B8%80%E9%BB%91%E7%BE%BD%E7%BB%92%E6%9C%8D%E7%BE%A4%E8%81%8A' },
]

const newsList = ref([])
const loading = ref(true)
const usingFallback = ref(false)
const updatedAt = ref(null)
const sourceName = ref('微博热搜')
const sourceLink = ref(SOURCE_URL)

const statusText = computed(() => {
  if (loading.value) return '更新中...'
  if (usingFallback.value) return '离线热榜'
  if (!updatedAt.value) return ''
  const d = new Date(updatedAt.value)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} 更新`
})

function rankClass(index) {
  return index < 3 ? `rank-top rank-${index + 1}` : ''
}

function formatHot(hot) {
  if (hot === null || hot === undefined || hot === '') return ''
  if (typeof hot === 'string' && /[^\d.]/.test(hot)) return hot
  const value = Number(hot)
  if (!Number.isFinite(value)) return String(hot)
  if (value >= 100000000) return `${(value / 100000000).toFixed(1)}亿`
  if (value >= 10000) return `${(value / 10000).toFixed(1)}万`
  return String(value)
}

function normalizeList(payload) {
  const raw = Array.isArray(payload?.data) ? payload.data : []
  return raw
    .map((item) => ({
      title: String(item.title || item.name || item.word || '').trim(),
      hot: item.hot_value ?? item.hot ?? item.hotValue ?? item.hot_value_desc ?? item.hotDesc ?? '',
      link: item.link || item.url || '',
    }))
    .filter((item) => item.title)
    .slice(0, 12)
}

function readCache() {
  try {
    const cache = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null')
    if (cache && Date.now() - cache.time < CACHE_TTL && Array.isArray(cache.list) && cache.list.length) {
      return cache
    }
  } catch (e) {
    // 忽略缓存读取异常
  }
  return null
}

function writeCache(list) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), list }))
  } catch (e) {
    // 忽略缓存写入异常
  }
}

function useFallback() {
  usingFallback.value = true
  if (!newsList.value.length) {
    newsList.value = FALLBACK_NEWS.map((item) => ({ ...item }))
  }
}

async function loadNews(force = false) {
  if (loading.value && newsList.value.length) return
  loading.value = true

  if (!force) {
    const cache = readCache()
    if (cache) {
      newsList.value = cache.list
      updatedAt.value = cache.time
      usingFallback.value = false
      loading.value = false
      return
    }
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const response = await fetch(force ? `${API_URL}?_t=${Date.now()}` : API_URL, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const data = await response.json()
    const list = normalizeList(data)
    if (!list.length) throw new Error('empty hot list')
    newsList.value = list
    usingFallback.value = false
    updatedAt.value = Date.now()
    sourceName.value = '微博热搜'
    sourceLink.value = SOURCE_URL
    writeCache(list)
  } catch (error) {
    console.warn('热点新闻获取失败，使用离线热榜:', error)
    useFallback()
  } finally {
    clearTimeout(timer)
    loading.value = false
  }
}

onMounted(() => {
  loadNews()
})
</script>

<style scoped>
.hotnews-card {
  width: min(100%, 360px);
  margin: 0 auto;
  padding: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 18px !important;
}

.hotnews-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px 10px;
  flex-shrink: 0;
}

.hotnews-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.hotnews-heading-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  color: #ffb15c;
  background: radial-gradient(circle at 30% 30%, rgba(255, 170, 80, 0.35), rgba(255, 120, 40, 0.08));
  box-shadow: 0 0 12px rgba(255, 145, 60, 0.35);
}

.hotnews-heading-text {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #eaf7ff;
  text-shadow: 0 0 12px rgba(80, 190, 255, 0.45);
  white-space: nowrap;
}

.hotnews-refresh {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px solid rgba(125, 211, 252, 0.28);
  border-radius: 50%;
  color: #bfeaff;
  background: rgba(56, 189, 248, 0.1);
  cursor: pointer;
  transition: all 0.25s ease;
}

.hotnews-refresh:hover {
  color: #ffffff;
  background: rgba(56, 189, 248, 0.28);
  box-shadow: 0 0 14px rgba(56, 189, 248, 0.45);
}

.hotnews-refresh.is-loading :deep(.v-icon) {
  animation: hotnews-spin 0.9s linear infinite;
}

@keyframes hotnews-spin {
  to {
    transform: rotate(360deg);
  }
}

.hotnews-list {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 0 10px 4px;
  overflow-y: auto;
}

.hotnews-item {
  flex: 1 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 5px 6px;
  border-radius: 9px;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;
}

.hotnews-item:hover {
  background: rgba(56, 189, 248, 0.14);
  transform: translateX(2px);
}

.hotnews-rank {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 6px;
  font-size: 0.7rem;
  font-weight: 700;
  color: rgba(191, 234, 255, 0.78);
  background: rgba(94, 165, 255, 0.12);
}

.hotnews-rank.rank-top {
  color: #ffffff;
}

.hotnews-rank.rank-1 {
  background: linear-gradient(135deg, #ff6b6b, #ff965c);
  box-shadow: 0 0 10px rgba(255, 107, 107, 0.55);
}

.hotnews-rank.rank-2 {
  background: linear-gradient(135deg, #ff9f43, #ffc46b);
  box-shadow: 0 0 10px rgba(255, 159, 67, 0.45);
}

.hotnews-rank.rank-3 {
  background: linear-gradient(135deg, #38bdf8, #818cf8);
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.45);
}

.hotnews-item-title {
  flex: 1;
  min-width: 0;
  font-size: 0.78rem;
  line-height: 1.35;
  color: rgba(232, 246, 255, 0.94);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hotnews-item:hover .hotnews-item-title {
  color: #a5f3fc;
}

.hotnews-heat {
  flex-shrink: 0;
  font-size: 0.68rem;
  color: rgba(147, 197, 253, 0.75);
  font-variant-numeric: tabular-nums;
}

.hotnews-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 16px 10px;
  font-size: 0.68rem;
  color: rgba(147, 197, 253, 0.65);
  flex-shrink: 0;
}

.hotnews-source {
  color: rgba(125, 211, 252, 0.8);
  text-decoration: none;
}

.hotnews-source:hover {
  color: #e0f2fe;
}

.hotnews-skeleton {
  flex: 1 0 auto;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 32px;
  height: 34px;
  padding: 0 6px;
}

.skeleton-rank {
  width: 18px;
  height: 18px;
  border-radius: 6px;
  background: rgba(125, 211, 252, 0.12);
}

.skeleton-line {
  height: 10px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(125, 211, 252, 0.08), rgba(125, 211, 252, 0.24), rgba(125, 211, 252, 0.08));
  background-size: 200% 100%;
  animation: hotnews-shimmer 1.4s ease infinite;
}

@keyframes hotnews-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@media (max-width: 600px) {
  .hotnews-card {
    width: min(100%, 337px);
  }
}
</style>
