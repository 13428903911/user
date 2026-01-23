<template>
  <div class="leleo-typewriter" :style="{ textAlign: 'center' }">
    <span class="qm">“</span>
    <span ref="text" class="msg"></span>
    <span class="qm">”</span>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import TypeIt from "typeit";
import config from "../config.js";

const text = ref(null);
let typeInstance = null; // 保存实例，用于销毁

// 安全获取配置
function getConfig() {
  try {
    if (import.meta.env.VITE_CONFIG) {
      return JSON.parse(import.meta.env.VITE_CONFIG);
    }
  } catch (e) {
    console.warn("VITE_CONFIG 解析失败，使用默认配置", e);
  }
  return config;
}

onMounted(() => {
  const configData = getConfig();
  const strings = configData.typeWriterStrings || ["欢迎来到我的主页！"];

  typeInstance = new TypeIt(text.value, {
    strings,
    speed: 150,
    lifeLike: true,
    cursor: true,
    breakLines: false,
    loop: true,
    cursorChar: `<span class="typeit-cursor" style="font-size: 26px; color: var(--leleo-vcard-color);">|</span>`,
  }).go();
});

// ✅ 关键：组件卸载前销毁实例，防止内存泄漏
onBeforeUnmount(() => {
  if (typeInstance && typeof typeInstance.destroy === "function") {
    typeInstance.destroy();
  }
});
</script>

<style scoped>
.leleo-typewriter {
  min-height: 76px; /* 保证容器有足够高度，避免布局跳动 */
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 12px 0;
}

.msg,
.qm {
  color: var(--leleo-vcard-color);
  letter-spacing: 1.5px;
  font-family: "Helvetica Neue", Arial, sans-serif;
  font-size: 25px;
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
  line-height: 1.4;
  word-break: break-word; /* 防止长句溢出 */
}

/* 光标样式：不用 ::v-deep，直接定义 class（TypeIt 会注入到 DOM） */
:global(.typeit-cursor) {
  display: inline-block;
  animation: blink 1s infinite;
  margin-left: 4px;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* 响应式调整 */
@media screen and (min-width: 960px) and (max-width: 1200px) {
  .msg,
  .qm {
    font-size: 20px;
  }
}

@media (max-width: 960px) {
  .leleo-typewriter {
    min-height: 60px;
  }
  .msg,
  .qm {
    font-size: 16px;
    letter-spacing: 1px;
  }
}
</style>