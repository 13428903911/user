<template>
  <div>
    <!-- 欢迎文字 -->
    <div :style="xs || sm ? {'display': 'none'} : {'font-size': '3.6rem', 'margin-top': '1rem', 'margin-bottom': '1.5rem'}" class="leleo-left-welcome leleo-welcome">
      <span class="welcome-prefix">{{ welcomeParts.prefix }}</span>
      <span class="welcome-name">{{ welcomeParts.name }}</span>
      <span class="welcome-emoji">👋</span>
    </div>

    <!-- 搜索区 + 时间卡片 -->
    <v-row align="center">
      <!-- 左侧：搜索 + 打字机 -->
      <v-col cols="12" md="8">
        <v-text-field
          class="v-card"
          :style="xs || sm ? {'display': 'none'} : {}"
          v-model="searchQuery"
          placeholder="搜索..."
          variant="outlined"
          rounded
          hide-details
          @keyup.enter="performSearch"
          style="border-radius: 25px;"
        >
          <template v-slot:prepend-inner>
            <v-menu>
              <template v-slot:activator="{ props }">
                <v-btn variant="text" v-bind="props" class="engine-btn">
                  {{ selectedEngine.title }}
                  <v-icon icon="mdi-chevron-down"></v-icon>
                </v-btn>
              </template>
              <v-list class="glass-list">
                <v-list-item
                  v-for="engine in searchEngines"
                  :key="engine.value"
                  @click="selectedEngine = engine"
                  density="compact"
                >
                  {{ engine.title }}
                </v-list-item>
              </v-list>
            </v-menu>
          </template>

          <template v-slot:append-inner>
            <v-btn
              :icon="isUrl ? 'mdi-earth' : 'mdi-magnify'"
              variant="text"
              @click="performSearch"
            ></v-btn>
          </template>
        </v-text-field>

        <typewriter 
        class="ma-3 d-flex align-center justify-center" 
        style="min-height: 100px" 
        />
      </v-col>
    </v-row>

    <!-- 项目卡片 -->
    <v-container class="project-card-container">
      <v-row>
        <v-col
          v-for="(item, key) in projectcards"
          :key="key"
          cols="6"
          md="4"
          lg="3"
          :style="xs ? {'padding': '6px 6px 30px 6px'} : {'padding': '12px'}"
          style="position: relative;"
          class="loop-list preserve-3d"
        >
         <img
            v-if="!xs && !sm && item.threeUrl"
            :src="item.threeUrl"
            :class="[
              'card-img',
              item.threeBlend && 'card-img-blend',
              xs && 'card-img-xs',
              sm && 'card-img-sm',
              md && 'card-img-md',
              lg && 'card-img-lg',
              xl && 'card-img-xl'
            ]"
          />
          <v-card class="preserve-3d-text project-card">
            <v-img
              aspect-ratio="1.7778"
              :src="item.img"
              cover
              :style="{ opacity: (!xs && !sm) ? 0.2 : 0.9 }"
            ></v-img>
            
            <div class="card-title" :style="xs ? {'font-size': '0.9rem', 'padding': '0.15rem 0.5rem'} : {'font-size': '1.1rem', 'padding': '0.2rem 0.8rem'}">
              {{ item.title }}
            </div>
            <v-card-subtitle class="card-subtitle" :style="xs ? {'font-size': '0.6rem', 'padding': '0.1rem 0.5rem'} : {'font-size': '0.8rem', 'padding': '0.15rem 0.6rem'}">
              {{ item.subtitle }}
            </v-card-subtitle>

            <v-card-actions class="preserve-3d" :style="xs || sm || md ? {'padding': '0', 'min-height': '0', 'height': '2.5rem'} : {'min-height': '0', 'height': '2.8rem'}">
              <v-btn
                v-if="item.openSameTab"
                class="card-text"
                :text="item.go"
                @click="openInSameTab(item.url)"
              />
              <v-btn
                v-else
                :href="item.url"
                class="card-text"
                target="_blank"
                :text="item.go"
              />
              <v-spacer></v-spacer>
              <v-btn
                :icon="item.show ? 'mdi-chevron-up' : 'mdi-chevron-down'"
                class="card-text"
                @click="toggleProject(item, key)"
              ></v-btn>
            </v-card-actions>

            <v-expand-transition>
              <div v-show="item.show" class="preserve-3d">
                <v-divider></v-divider>
                <v-card-text class="card-text" :style="xs ? {'font-size': '0.7rem'} : {'overflow-wrap': 'break-word', 'word-break': 'break-all', 'white-space': 'normal'}">
                  {{ item.text }}
                </v-card-text>
              </div>
            </v-expand-transition>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick  } from 'vue'
import { useDisplay } from 'vuetify'
import typewriter from '../components/typewriter.vue'



// --- 响应式屏幕判断 ---
const { xs, sm, md,lg,xl  } = useDisplay()

// --- 接收 props ---
const props = defineProps({
  configdata: Object,
  projectcards: Array
})

// --- 数据定义 ---
const searchQuery = ref('')
const selectedEngine = ref({ title: 'Bing', value: 'bing' })
const searchEngines = [
  { title: 'Bing', value: 'bing' },
  { title: 'Google', value: 'google' },
  { title: '百度', value: 'baidu' },
  { title: 'Yandex', value: 'yandex' },
  { title: 'DuckDuckGo', value: 'duckduckgo' }
]
const tiltCard = ref('')

// --- 计算属性 ---
const isUrl = computed(() => {
  const str = searchQuery.value.trim()
  return isLikelyUrl(str)
})

const welcomeParts = computed(() => {
  const title = props.configdata?.welcometitle || ''
  const lastSpace = title.lastIndexOf(' ')
  if (lastSpace <= 0) return { prefix: title, name: '' }
  const beforeLast = title.slice(0, lastSpace)
  const secondLastSpace = beforeLast.lastIndexOf(' ')
  if (secondLastSpace <= 0) return { prefix: title, name: '' }
  return {
    prefix: title.slice(0, secondLastSpace + 1),
    name: title.slice(secondLastSpace + 1),
  }
})

// --- 方法 ---
const toggleProject = (item, key) => {
  item.show = !item.show
  props.projectcards?.forEach((card, i) => {
    if (i !== key) card.show = false
  })
}

const openInSameTab = (url) => {
  if (!url) return
  try {
    window.location.assign(new URL(url, window.location.href).href)
  } catch {
    window.location.href = url
  }
}

const performSearch = () => {
  const query = searchQuery.value.trim()
  if (!query) return

  if (isUrl.value) {
    let url = query
    if (!/^[a-z]+:\/\//i.test(url)) url = 'http://' + url
    window.open(url, '_blank')
  } else {
    const engineUrls = {
      google: `https://www.google.com/search?q=${encodeURIComponent(query)}`,
      bing: `https://www.bing.com/search?q=${encodeURIComponent(query)}`,
      baidu: `https://www.baidu.com/s?wd=${encodeURIComponent(query)}`,
      yandex: `https://yandex.com/search/?text=${encodeURIComponent(query)}`,
      duckduckgo: `https://duckduckgo.com/?q=${encodeURIComponent(query)}`
    }
    window.open(engineUrls[selectedEngine.value.value], '_blank')
  }
}

const isLikelyUrl = (input) => {
  const str = input.trim()
  if (/^(https?|ftp):\/\//i.test(str)) return true
  const domainPattern = /^([a-z0-9-]+\.)+[a-z]{2,}(\/.*)?$/i
  const localPattern = /^(localhost|\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})(:\d+)?(\/.*)?$/i
  return domainPattern.test(str) || localPattern.test(str)
}


// --- 生命周期 ---
onMounted(async () => {
  if (!xs.value && !sm.value) {
    setTimeout(() => {
      VanillaTilt.init(document.querySelectorAll(".loop-list"), {
        max: 12,        // 最大倾斜角度
        speed: 3000,    // 倾斜动画速度
      });
    }, 1000);
  }
})
</script>

<style scoped>
@import url(/css/app.less);
@import url(/css/mobile.less);

.glass-list {
  background: transparent !important;
  backdrop-filter: blur(var(--leleo-blur));
  border-radius: 5%;
  color: var(--leleo-vcard-color);
  overflow: hidden;
}
.preserve-3d{
  transform-style: preserve-3d;
  perspective: 800px;
}
.preserve-3d-text{
  transform-style: preserve-3d;
  perspective: 800px;
}
.project-card-container{
  padding: 0 8px !important;
}
.project-card{
  height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 18px !important;
  overflow: hidden;
}
.project-card :deep(.v-img){
  flex-shrink: 0;
}
.project-card .v-card-subtitle{
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.project-card .v-card-actions{
  margin-top: auto;
}
.card-img{
  width: 100%;
  height: 200px;
  position:absolute;
  object-fit: scale-down;
  left: 0;
  top:0%;
  z-index: 1;
  transform: translateZ(50px);
  transition: transform 0.3s ease;
  pointer-events: none;
}
.card-img-blend{
  filter: drop-shadow(0 0 18px rgba(56, 189, 248, 0.55));
}
.preserve-3d:hover .card-img{
  transform: translateZ(150px) !important;
  transform: scale(2.6);
}
.card-text,.card-subtitle,.card-title{
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}
.preserve-3d:hover .card-title,
.preserve-3d:hover .card-text,
.preserve-3d:hover .card-subtitle {
  transform: translateZ(30px);
}
 .card-img-xs { height: 90px; }
.card-img-sm { height: 100px; }
.card-img-md { height: 120px; }
.card-img-lg { height: 150px; }
.card-img-xl { height: 200px;} 
</style>