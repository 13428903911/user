<!-- App.vue or your main component file -->
<template>
  <v-app 
  class="vapp-fullscreen-background" 
  :class="{ 'radius-before': !xs }"
  :style="xs?
  {height: '100%',width: '100%',top: '0',left:'0'}
  :
  (sm?{height: '98%',width: '98%',top: '1%',left:' 1%'}:{height: '96.6%',width: '99%',top: '1.7%',left:' 0.5%'})"
  >
    <AiChatPage v-if="isAiChatPage" />
    <template v-else>
    <transition name="fade">
      <div class="loading" v-show="isloading">
        <loader></loader>
      </div>
    </transition>
    <!-- <FluidCursor style="position: fixed;left: 0;top: 0;z-index: 1;" /> -->

    <video 
      autoplay 
      loop 
      muted 
      class="video-bg" 
      id="bg-video" 
      ref="VdPlayer"
    :style="xs?{height: '100%',width: '100%',top: '0',left:'0'}:(sm?{height: '98%',width: '98%',top: '1%',left:' 1%','border-radius': '16px'}:{height: '96.6%',width: '99%',top: '1.7%',left:' 0.5%','border-radius': '16px',})">
        <source :src=videosrc type="video/mp4">
    </video>

    <div class="floating-switch-container">
      <v-switch
        v-model="isClearScreen"
        inset
        :style="xs?{'transform':'scale(0.6) translateX(15%)'}:{}"
        class="floating-switch"
        @mouseover="expandSwitch"
        @mouseleave="collapseSwitch"
      ></v-switch>
    </div>

    <div 
    v-show="!isloading && !isClearScreen" 
    :style="xs||sm?{'overflow-y': 'auto','overflow-x': 'hidden'}:{}">
        <v-row>
            <v-col cols="12" md="4" lg="3" class="leleo-left" align="center">
              <div 
              :style="xs||sm?{'font-size':'1.9rem','margin-top':'0.75rem'}:{'display':'none'}" 
              class="leleo-left-welcome leleo-welcome">
                <span class="welcome-prefix">{{ welcomeParts.prefix }}</span>
                <span class="welcome-name">{{ welcomeParts.name }}</span>
                <span class="welcome-emoji">👋</span>
              </div>
              <div class="avatar-stage" :style="xs||sm?{'margin-top': '0'}:{'margin-top': '2rem'}">
                <span class="avatar-glow"></span>
                <span class="avatar-orbit"></span>
                <span class="avatar-orbit avatar-orbit-back"></span>
              <v-avatar 
                class="leleo-left-avatar" 
                :size="xs||sm?140:160" 
                @mouseenter="musicplayershow(1)" 
                @mouseleave="musicplayershow(0)"
              >
                  <v-img 
                    :class="{'leleo-spin':isPlaying}"
                    alt="Leleo"
                    :src=configdata.avatar
                  />
                  <!-- 由于当ismusicplayer显示后，fadein无效果，所以需要设置一个过渡动画 -->
                  <transition name="fade">
                    <v-card 
                      v-show="ismusicplayer" 
                      class="musicplayer" 
                      :class="{'fade-in':ismusicplayer}" 
                      variant="tonal"
                    >
                      <div v-if="audioLoading" class="loading-spinner">
                          <v-progress-circular indeterminate></v-progress-circular>
                      </div>
                      <span ref="audiotitle" class="musicplayer-text"
                        style="top: 1.6rem;font-weight: bolder;"
                      >{{ musicinfo?.[0]?.title }}</span>
                      <span ref="audioauthor" class="musicplayer-text"
                        style="bottom: 1.4rem;"
                      >{{ musicinfo?.[0]?.author }}</span>
                      <audio v-show="false" ref="audioPlayer" :src="musicinfo?.[0]?.url"
                      @waiting="onWaiting"
                      @canplay="onCanPlay">
                      </audio>
                        <v-btn :size="xs||sm?22:30" color="#999999" icon @click="previousTrack()">
                        <v-icon>mdi-skip-previous</v-icon>
                        </v-btn>
                        <v-btn :size="xs||sm?35:48" color="#999999" icon @click="togglePlay()">
                        <v-icon>{{ isPlaying? 'mdi-pause' : 'mdi-play' }}</v-icon>
                        </v-btn>
                        <v-btn :size="xs||sm?22:30" color="#999999" icon @click="nextTrack()">
                        <v-icon>mdi-skip-next</v-icon>
                        </v-btn>
                  </v-card>
                  </transition>
                </v-avatar>
              </div>

              <!-- 标签 -->
              <div class="leleo-tags leleo-avatar-tags">
                <span
                  v-for="(tag, index) in tagList"
                  :key="`${index}-${tag.text}`"
                  class="leleo-tag"
                  :style="{ '--tag-color': tag.color || '#7dd3fc' }"
                >
                  <v-icon v-if="tag.icon" :icon="tag.icon" size="15" class="leleo-tag-icon" />
                  <span class="leleo-tag-text">{{ tag.text }}</span>
                </span>
              </div>

              <HotNews class="leleo-hotnews" :style="hotNewsStyle" />

                <!-- 图标 -->
                <v-container class="leleo-left-socialIconsContainer">
                  <div class="leleo-icon-bar">
                    <v-btn
                      v-for="item in socialPlatformIcons"
                      :key="item.icon"
                      :size="xs ? 25 : 31"
                      variant="tonal"
                      color="var(--leleo-vcard-color)"
                      class="leleo-social-bticon"
                      icon
                      :href="item.link"
                      target="_blank"
                    >
                      <v-icon :icon="item.icon" :size="xs ? 18 : 22" class="social-bticon-icon"></v-icon>
                    </v-btn>

                    <!-- 设置图标放在最后 -->
                    <v-speed-dial
                      class="setting"
                      location="right center"
                      transition="slide-x-transition"
                    >
                      <template v-slot:activator="{ props: activatorProps }">
                        <v-btn
                          class="leleo-setting-fab"
                          :size="xs ? 25 : 31"
                          color="var(--leleo-vcard-color)"
                          variant="tonal"
                          icon
                          v-bind="activatorProps"
                        >
                          <v-icon icon="mdi-cog" :size="xs ? 18 : 22" />
                        </v-btn>
                      </template>
                      <v-btn
                        variant="tonal"
                        class="setbtn"
                        key="1"
                        icon="mdi-key-chain"
                        @click="dialog1 = true"
                        size="31"
                        color="var(--leleo-vcard-color)"
                      />
                      <v-btn
                        variant="tonal"
                        class="setbtn"
                        key="2"
                        icon="mdi-information"
                        @click="dialog2 = true"
                        size="31"
                        color="var(--leleo-vcard-color)"
                      />
                      <v-btn
                        variant="tonal"
                        class="setbtn"
                        key="3"
                        icon="$error"
                        size="31"
                        color="var(--leleo-vcard-color)"
                      />
                    </v-speed-dial>
                  </div>
                </v-container>
            </v-col>

            <!-- 右边结构 -->
            <v-col 
              cols="12" 
              md="8" 
              lg="9" 
              style="height: 100vh;" 
              :style="xs||sm ?{}:{'overflow': 'auto'}"
            >
                <homeright :configdata="configdata" :projectcards="projectcards"></homeright>
            </v-col>
        </v-row>
    </div>

    <v-dialog
        v-model="dialog1"
        width="1000"
        height="700"
      >
      <v-card elevation="3" style="backdrop-filter: blur(10px);">
        <v-tabs
          v-model="tab"
          :items="tabs"
          align-tabs="center"
          height="60"
          slider-color=var(--leleo-vcard-color)
        >
          <template v-slot:tab="{ item }">
            <v-tab
              :prepend-icon="item.icon"
              :text="item.text"
              :value="item.value"
              class="text-none"
            ></v-tab>
          </template>

          <template v-slot:item="{ item }">
            <v-tabs-window-item :value="item.value" class="pa-4">
              <div v-if="item.value=='tab-3' && musicinfoLoading" class="loading-spinner" align="center">
                  <v-progress-circular indeterminate></v-progress-circular>
              </div>
              <!-- 通过组件绑定不同tab项的组件 -->
              <component v-if="item.value!='tab-3' || (item.value=='tab-3' && !musicinfoLoading)" :is="item.component" @cancel="handleCancel"
              :musicinfo="item.value=='tab-3'?musicinfo:[]"
              :currentIndex="item.value=='tab-3'?playlistIndex:null"
              :isPlaying="item.value=='tab-3'?isPlaying:null"
              :audioPlayer="item.value=='tab-3'?audioPlayer:null"
              :fromLyrics="item.value=='tab-3'?lyrics:null"
              :audioLoading="item.value=='tab-3'?audioLoading:null"
              @update:current-index="updateCurrentIndex"
              @update:is-playing="updateIsPlaying"
              @update:current-lyrics="updateLyrics"
              ></component>
            </v-tabs-window-item>
          </template>
        </v-tabs>
      </v-card>
      </v-dialog>

      <v-dialog
        v-model="dialog2"
        width="700"
        height="500"
      >
      <v-card class="ma-3 pa-2" hover
          variant="tonal"
          rounded="lg"
          style="text-align: center;backdrop-filter: blur(10px);"
        >
          <template v-slot:title >
            <span class="leleo-card-title">关于</span>
          </template>
          <div style="display: flex;flex-direction: column;align-items: center;">
            <v-card class="ma-3 pa-2" hover
              variant="tonal"
              max-width="400"
              rounded="lg"
              style="text-align: center;"
              >
              <template v-slot:subtitle>
                <span class="leleo-card-subtitle">本页基于以下技术及服务搭建</span>
              </template>
              <div>
                <v-tooltip  v-for="item in stackicons" :key="item.icon" v-model="item.model" location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn icon v-bind="props" :color="item.color" rounded="lg" class="ma-1 stack-btn" size="35">
                      <v-icon size="25" color="white">{{item.icon}}</v-icon>
                    </v-btn>
                  </template>
                  <span>{{item.tip}}</span>
                </v-tooltip>
                <!-- 自定义 -->
                <v-tooltip location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn v-bind="props" rounded="lg" class="ma-1 stack-btn" size="35">
                      <v-avatar image="/user-img/vite.svg" rounded="0" size="23"></v-avatar>
                    </v-btn>
                  </template>
                  <span>vite</span>
                </v-tooltip>
                <v-tooltip location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn v-bind="props" rounded="lg" class="ma-1 stack-btn" size="35" color="#254B7C">
                      <span style="font-size: 8px;font-weight: bolder;">{less}</span>
                    </v-btn>
                  </template>
                  <span>less</span>
                </v-tooltip>
                <v-tooltip location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn v-bind="props" rounded="lg" class="ma-1 stack-btn" size="35">
                      <v-avatar image="/user-img/mdi.svg" rounded="0" size="35"></v-avatar>
                    </v-btn>
                  </template>
                  <span>mdi</span>
                </v-tooltip>
                <v-tooltip location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn v-bind="props" rounded="lg" class="ma-1 stack-btn" size="35">
                      <v-avatar image="/user-img/chartjs.png" rounded="0" size="23"></v-avatar>
                    </v-btn>
                  </template>
                  <span>chartjs</span>
                </v-tooltip>
                <v-tooltip location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn v-bind="props" rounded="lg" class="ma-1 stack-btn" size="35" color="#0F1225">
                      <v-avatar image="/user-img/meting.png" rounded="0" size="23"></v-avatar>
                    </v-btn>
                  </template>
                  <span>meting</span>
                </v-tooltip>
                <v-tooltip location="top">
                  <template v-slot:activator="{ props }">
                    <v-btn v-bind="props" rounded="lg" class="ma-1 stack-btn" size="35" color="#070707">
                      <v-avatar image="/user-img/uiverse.png" rounded="0" size="23"></v-avatar>
                    </v-btn>
                  </template>
                  <span>uiverse</span>
                </v-tooltip>
              </div>
            </v-card>

            <p class="ma-6">
              <span v-for="item in configdata.statement" :key="item">
                {{ item }}<br>
              </span>
            </p>
          </div>
        </v-card>
    </v-dialog>
    </template>
  </v-app>
</template>

<script setup>
// --- Import ---
import { ref, reactive, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
import { useDisplay } from 'vuetify';
import homeright from '../src/components/hoemright.vue';
import typewriter from './components/typewriter.vue';
import tab1 from './components/tabs/tab1.vue';
import tab2 from './components/tabs/tab2.vue';
import tab3 from './components/tabs/tab3.vue';
import AiChatPage from './components/AiChatPage.vue';
import loader from './components/loader.vue';
import spline from './components/spline/index.vue';
import config from './config.js';
import { getCookie } from './utils/cookieUtils.js';
import { setMeta,dataConsole } from './utils/common.js';
import FluidCursor from './components/fluidCursor/index.vue';
import HotNews from './components/HotNews.vue';

// --- Constants ---
const IMG_CDN = import.meta.env.VITE_IMG_CDN;
const sceneUrl = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

// --- Vuetify Display (Breakpoints) ---
const { xs, sm, md, lg, xl } = useDisplay();

// --- Data (Reactive Refs and Reactive Objects) ---
const isloading = ref(true);
const isClearScreen = ref(false);
const configdata = ref(config);
const dialog1 = ref(false);
const dialog2 = ref(false);
const personalizedtags = ref(null);
const videosrc = ref('');
const ismusicplayer = ref(false);
const isPlaying = ref(false);
const playlistIndex = ref(0);
const audioLoading = ref(false);
const musicinfo = ref(null);
const musicinfoLoading = ref(false);
const lyrics = ref({});
const socialPlatformIcons = ref(null);
const isExpanded = ref(false);
const stackicons = reactive([
  {icon:"mdi-vuejs",color:"green", model: false,tip: 'vue'},
  {icon:"mdi-language-javascript",color:"#CAD300", model: false,tip: 'javascript'},
  {icon:"mdi-language-css3",color:"blue", model: false,tip: 'css'},
  {icon:"mdi-language-html5",color:"red", model: false,tip: 'html'},
  {icon:"$vuetify",color:"#1697F6", model: false,tip: 'vuetify'},
]);
const projectcards = ref(null);
const tab = ref(null);
const tabs = reactive([
  {
    icon: 'mdi-pencil-plus',
    text: '样式预览',
    value: 'tab-1',
    component: tab1,
  },
  {
    icon: 'mdi-wallpaper',
    text: '背景预览',
    value: 'tab-2',
    component: tab2,
  },
  {
    icon: 'mdi-music-circle-outline',
    text: '音乐播放',
    value: 'tab-3',
    component: tab3,
  },
]);

// --- Computed Properties ---
const currentSong = computed(() => {
  return musicinfo.value?.[playlistIndex.value];
});

const isAiChatPage = computed(() => {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('page') === 'ai-chat';
});

// --- Refs for DOM Elements ---
const VdPlayer = ref(null);
const audioPlayer = ref(null);
const audiotitle = ref(null);
const audioauthor = ref(null);

const welcomeParts = computed(() => {
  const title = configdata.value?.welcometitle || '';
  const lastSpace = title.lastIndexOf(' ');
  if (lastSpace <= 0) return { prefix: title, name: '' };
  const beforeLast = title.slice(0, lastSpace);
  const secondLastSpace = beforeLast.lastIndexOf(' ');
  if (secondLastSpace <= 0) return { prefix: title, name: '' };
  return {
    prefix: title.slice(0, secondLastSpace + 1),
    name: title.slice(secondLastSpace + 1),
  };
});

const tagList = computed(() => {
  const tags = configdata.value?.tags || [];
  return tags.map((tag) => (typeof tag === 'string' ? { text: tag } : tag));
});

// --- HotNews 与右侧两行卡片对齐 ---
const hotNewsStyle = ref({});
let hotNewsObserver = null;

function syncHotNewsLayout() {
  if (xs.value || sm.value || md.value) {
    hotNewsStyle.value = {};
    return;
  }
  const leftEl = document.querySelector('.leleo-left');
  const gridEl = document.querySelector('.project-card-container .v-row');
  const hotEl = document.querySelector('.leleo-hotnews');
  if (!leftEl || !gridEl || !hotEl) return;
  const cards = gridEl.querySelectorAll('.project-card');
  if (!cards.length) return;

  const leftRect = leftEl.getBoundingClientRect();
  const firstRect = cards[0].getBoundingClientRect();
  const lastRect = cards[cards.length - 1].getBoundingClientRect();
  if (!firstRect.height || !lastRect.height) return;

  const targetHeight = Math.round(lastRect.bottom - firstRect.top);
  const desiredTop = Math.round(firstRect.top - leftRect.top);

  const currentMarginTop = parseFloat(hotNewsStyle.value.marginTop || 0);
  const hotRect = hotEl.getBoundingClientRect();
  const naturalTop = Math.round(hotRect.top - leftRect.top - currentMarginTop);
  const marginTop = Math.max(12, desiredTop - naturalTop);

  hotNewsStyle.value = {
    height: `${targetHeight}px`,
    marginTop: `${marginTop}px`,
  };
}

function setupHotNewsObserver() {
  if (hotNewsObserver) {
    hotNewsObserver.disconnect();
    hotNewsObserver = null;
  }
  const gridEl = document.querySelector('.project-card-container .v-row');
  if (!gridEl) return;
  hotNewsObserver = new ResizeObserver(() => syncHotNewsLayout());
  hotNewsObserver.observe(gridEl);
  syncHotNewsLayout();
}

// --- Methods ---
const setMetaFunc = setMeta;
const dataConsoleFunc = dataConsole;

// --- Helper Functions ---
function setMainProperty(imageurl) {
  const root = document.documentElement;

  let leleodata = getCookie("leleodata");
  if(leleodata){
    root.style.setProperty('--leleo-welcomtitle-color', `${leleodata.color.welcometitlecolor}`);
    root.style.setProperty('--leleo-vcard-color', `${leleodata.color.themecolor}`);
    root.style.setProperty('--leleo-brightness', `${leleodata.brightness}%`);
    root.style.setProperty('--leleo-blur', `${leleodata.blur}px`);
  }else{
    root.style.setProperty('--leleo-welcomtitle-color', `${configdata.value.color.welcometitlecolor}`);
    root.style.setProperty('--leleo-vcard-color', `${configdata.value.color.themecolor}`);
    root.style.setProperty('--leleo-brightness', `${configdata.value.brightness}%`);
    root.style.setProperty('--leleo-blur', `${configdata.value.blur}px`);
  }

  let leleodatabackground = getCookie("leleodatabackground");
  if(leleodatabackground){
    if(xs.value){
      if(leleodatabackground.mobile.type == "pic"){
        root.style.setProperty('--leleo-background-image-url', `url('${leleodatabackground.mobile.datainfo.url}')`);
        imageurl = leleodatabackground.mobile.datainfo.url;
        return imageurl;
      }else{
        videosrc.value = leleodatabackground.mobile.datainfo.url;
      }
    }else{
      if(leleodatabackground.pc.type == "pic"){
        root.style.setProperty('--leleo-background-image-url', `url('${leleodatabackground.pc.datainfo.url}')`);
        imageurl = leleodatabackground.pc.datainfo.url;
        return imageurl;
      }else{
        videosrc.value = leleodatabackground.pc.datainfo.url;
      }
    }

  }else{
    if(xs.value){
      if(configdata.value.background.mobile.type == "pic"){
        root.style.setProperty('--leleo-background-image-url', `url('${configdata.value.background.mobile.datainfo.url}')`);
        imageurl = configdata.value.background.mobile.datainfo.url;
        return imageurl;
      }else{
        videosrc.value = configdata.value.background.mobile.datainfo.url;
      }
    }else{
      if(configdata.value.background.pc.type == "pic"){
        root.style.setProperty('--leleo-background-image-url', `url('${configdata.value.background.pc.datainfo.url}')`);
        imageurl = configdata.value.background.pc.datainfo.url;
        return imageurl;
      }else{
        videosrc.value = configdata.value.background.pc.datainfo.url;
      }

    }
  }
}

function projectcardsShow(key){
  projectcards.value.forEach((item,index)=>{
    if(index!= key){
      item.show = false;
    }
  })
}

function handleCancel(){
  dialog1.value = false;
}

function jump(url){
  window.open(url, '_blank').focus();
}

async function getMusicInfo(){
  musicinfoLoading.value = true;
  try {
    const response = await fetch(`https://api.i-meto.com/meting/api?server=${configdata.value.musicPlayer.server}&type=${configdata.value.musicPlayer.type}&id=${configdata.value.musicPlayer.id}`
    );
    if (!response.ok) {
      throw new Error('网络请求失败');
    }
    musicinfo.value = await response.json();
    musicinfoLoading.value = false;
  } catch (error) {
    console.error('请求失败:', error);
  }
}

// --- Push to Baidu ---
async function pushBaiDu() {
  try {
    const response = await fetch('https://www.zaiyong.top/api/push-baidu', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        url: location.href
      })
    });
    const result = await response.json();
    // Optionally handle result
  } catch (error) {
    console.error('推送失败:', error);
  }
}

function musicplayershow(val) {
  ismusicplayer.value = val;
}

function setupAudioListener() {
  if (audioPlayer.value) {
    audioPlayer.value.addEventListener('ended', nextTrack);
  }
}

function togglePlay() {
  if (!isPlaying.value) {
    if (audioPlayer.value) {
      audioPlayer.value.play();
    }
    // isVdMuted = true; // Not directly used in the original code, might be a typo
  } else {
    if (audioPlayer.value) {
      audioPlayer.value.pause();
    }
    // isVdMuted = false; // Not directly used in the original code, might be a typo
  }
  isPlaying.value = !musicinfoLoading.value && !isPlaying.value;
}

function previousTrack() {
  playlistIndex.value = playlistIndex.value > 0 ? playlistIndex.value - 1 : (musicinfo.value?.length || 1) - 1;
  updateAudio();
}

function nextTrack() {
  playlistIndex.value = playlistIndex.value < (musicinfo.value?.length || 1) - 1 ? playlistIndex.value + 1 : 0;
  updateAudio();
}

function updateAudio() {
  if (audioPlayer.value && currentSong.value) {
    audioPlayer.value.src = currentSong.value.url;
    if (audiotitle.value) audiotitle.value.innerText = currentSong.value.title;
    if (audioauthor.value) audioauthor.value.innerText = currentSong.value.author;
    isPlaying.value = true;
    audioPlayer.value.play();
  }
}

function updateCurrentIndex(index) {
  playlistIndex.value = index;
  updateAudio();
}

function updateIsPlaying(isPlayingVal) {
  isPlaying.value = isPlayingVal;
}

function updateLyrics(lyricsVal){
  lyrics.value = lyricsVal;
}

// 监听等待事件（缓冲不足）
function onWaiting() {
  audioLoading.value = true;
}

// 监听可以播放事件（缓冲足够）
function onCanPlay() {
  audioLoading.value = false;
}

function expandSwitch() {
  isExpanded.value = true;
}

function collapseSwitch() {
  isExpanded.value = false;
}

// --- Lifecycle Hooks ---
onMounted(async () => {
  if (isAiChatPage.value) return;
  if(import.meta.env.VITE_CONFIG){
    configdata.value = JSON.parse(import.meta.env.VITE_CONFIG);
  }
  projectcards.value = configdata.value.projectcards;
  socialPlatformIcons.value = configdata.value.socialPlatformIcons;
  personalizedtags.value = configdata.value.tags;
  isloading.value = true;
  nextTick(() => setupHotNewsObserver());

  let imageurl = "";
  dataConsoleFunc();
  setMetaFunc(configdata.value.metaData.title,configdata.value.metaData.description,configdata.value.metaData.keywords,configdata.value.metaData.icon);

  imageurl = setMainProperty(imageurl);
  console.log("使用环境变量配置覆盖默认配置222",imageurl);

  // --- Async Load Images/Video ---
  const loadImage = () => {
    const imageUrls = [
      configdata.value.avatar,
      ...configdata.value.projectcards.map(item => item.img)
    ];
    return new Promise((resolve, reject) => {
      const imagePromises = imageUrls.map((url) => {
        return new Promise((resolve, reject) => {
            const imgs = new Image();
            imgs.src = url;
            imgs.onload = () => resolve();
            imgs.onerror = (err) => reject(err);
        });
      })

      // 设置超时机制：2.5秒
      const timeoutPromise = new Promise((resolve) => {
        setTimeout(() => {
          resolve();
        }, 2500);
      });

      // 等待所有图片加载完成或超时
      Promise.race([Promise.all(imagePromises), timeoutPromise]).then(()=>{
        if(imageurl){
          const img = new Image();
          img.src = imageurl;
          // resolve() 函数通将一个 Promise 对象从未完成状态转变为已完成状态
          img.onload = () => {resolve();};
          img.onerror = (err) => {reject(err);};
        }else{
          if (VdPlayer.value) {
            VdPlayer.value.onloadedmetadata = () => {
              setTimeout(() => {}, "200");
              resolve();
            };
            VdPlayer.value.onerror = (err) => {resolve();};
          } else {
            resolve(); // Fallback if VdPlayer not available yet
          }
        }
      })
    });
  };

  loadImage().then(() => {
    setTimeout(() => {
      isloading.value = false;
      nextTick(() => {
        setupHotNewsObserver();
        setTimeout(syncHotNewsLayout, 300);
      });
    }, "500");
  }).catch((err) => {
    console.error('壁纸加载失败:', err);
    setTimeout(() => {
      isloading.value = false;
      nextTick(() => {
        setupHotNewsObserver();
        setTimeout(syncHotNewsLayout, 300);
      });
    }, "100");
  });

  await getMusicInfo();  //获取音乐数据
  setupAudioListener();  //设置 ended 事件监听器，当歌曲播放结束时自动调用 nextTrack 方法。
  pushBaiDu()
});

onBeforeUnmount(() => {
  // 在组件销毁前移除事件监听器，防止内存泄漏。
  if (audioPlayer.value) {
    audioPlayer.value.removeEventListener('ended', nextTrack);
  }
  if (hotNewsObserver) {
    hotNewsObserver.disconnect();
    hotNewsObserver = null;
  }
});

// --- Watchers ---
watch(isClearScreen, (val) => {
  if(!videosrc.value){
    return
  }
  if(val){
    if (VdPlayer.value) {
      VdPlayer.value.style.zIndex = 0;
      VdPlayer.value.controls = true;
    }
  }else{
    if (VdPlayer.value) {
      VdPlayer.value.style.zIndex = -100;
      VdPlayer.value.controls = false;
    }
  }
});

watch(audioLoading, (val) => {
  isPlaying.value = !val;
});

// --- Export for Composition API usage (optional if needed outside this component) ---
// The component's logic is fully encapsulated within the <script setup> block.
// If you need to expose anything, you can do it like this:
// defineExpose({ /* exposed properties/methods */ });
</script>

<style scoped>
@import url(/css/app.less);
@import url(/css/mobile.less);
</style>