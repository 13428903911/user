<template>
  <div class="canvas-clock-wrapper" :style="wrapperStyle">
    <!-- 时间文字 -->
    <div class="time-text">{{ formattedTime }}</div>
    <!-- 日期文字 -->
    <div class="date-text">{{ formattedDate }}</div>
    <!-- 周几文字 -->
    <div class="weekday-text">{{ weekday }}</div>
    <!-- 天气信息 -->
    <div class="weather-info" v-if="showWeather && weatherData.temp">
      <div class="weather-icon">
        <!-- 使用emoji作为天气图标 -->
        <span class="weather-emoji">{{ weatherEmoji }}</span>
        <span class="weather-temp">
          {{ weatherData.temp }}°
        </span>
      </div>
      <div class="weather-condition">
        {{ weatherData.city }} {{ weatherData.condition }}
      </div>
    </div>
    <!-- 背景色层 -->
    <div class="solid-background" :style="solidBackgroundStyle"></div>
    <!-- 模糊背景图 -->
    <div v-if="mergedConfig.backgroundImage" class="blur-background" :style="blurBackgroundStyle"></div>
    <!-- 清晰时钟层 -->
    <canvas ref="canvasRef" class="canvas-clock"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed, onBeforeUnmount } from 'vue'

const props = defineProps({
  size: { type: Number, default: 400 },
  config: { type: Object, default: () => ({}) },
  formattedTime: { type: String, default: '' },
  formattedDate: { type: String, default: '' },
  weekday: { type: String, default: '' },
})

const canvasRef = ref(null)
let animationId = null
let isUnmounted = false
const faceImageCache = ref(null)
const weatherData = ref({
  temp: '',
  condition: '',
  city: '',
  icon: ''
})

// 默认配置
const defaultConfig = {
  bgColor: 'transparent',
  faceColor: '#ffffff', 
  faceImage: '',
  backgroundImage: '',
  hourColor: '#000000',
  minuteColor: '#000000',
  secondColor: '#ff0000',
  textColor: '#000000',
  majorTickColor: '#ff0000',
  minorTickColor: '#aaaaaa',
  centerDotColor: '#000000',
  showBackgroundCircle: false,
  faceImageOpacity: 1.0,
  backgroundBlur: 5,
  backgroundOpacity: 0.7,
  backgroundBrightness: 0.9,
  weatherCity: 'shenzhen', // 天气城市，支持中文或拼音
  showWeather: true, // 是否显示天气
  autoUpdateWeather: true, // 是否自动更新天气
  updateInterval: 30 // 更新间隔（分钟）
}

const mergedConfig = computed(() => ({
  ...defaultConfig,
  ...props.config
}))

// 计算是否显示天气
const showWeather = computed(() => {
  return mergedConfig.value.showWeather
})

// 根据天气状况返回对应的emoji
// 根据天气状况返回对应的emoji
const weatherEmoji = computed(() => {
  const condition = weatherData.value.condition?.toLowerCase() || ''
  
  if (condition.includes('晴') || condition.includes('clear') || condition.includes('sunny') || condition.includes('sun')) return '☀️'
  if (condition.includes('少云') || condition.includes('partly cloudy') || condition.includes('partly')) return '⛅'
  if (condition.includes('多云') || condition.includes('cloudy') || condition.includes('cloud')) return '☁️'
  if (condition.includes('阴') || condition.includes('overcast') || condition.includes('阴天')) return '☁️'
  if (condition.includes('雨') || condition.includes('rain') || condition.includes('drizzle') || condition.includes('patchy rain')) return '🌧️'
  if (condition.includes('雪') || condition.includes('snow') || condition.includes('blizzard')) return '❄️'
  if (condition.includes('雷') || condition.includes('thunder') || condition.includes('storm')) return '⛈️'
  if (condition.includes('雾') || condition.includes('fog') || condition.includes('haze') || condition.includes('mist')) return '🌫️'
  if (condition.includes('风') || condition.includes('wind') || condition.includes('breezy')) return '💨'
  if (condition.includes('冰') || condition.includes('ice')) return '🧊'
  if (condition.includes('沙') || condition.includes('sand')) return '🌪️'
  return '🌤️'
})

// 监听 faceImage 变化，预加载图片
watch(() => mergedConfig.value.faceImage, (newUrl) => {
  if (newUrl) {
    const img = new Image()
    img.onload = () => {
      faceImageCache.value = img
    }
    img.onerror = () => {
      console.error('表盘背景图片加载失败:', newUrl)
      faceImageCache.value = null
    }
    img.src = newUrl
  } else {
    faceImageCache.value = null
  }
}, { immediate: true })

// 监听城市变化，重新获取天气
watch(() => mergedConfig.value.weatherCity, (newCity) => {
  if (mergedConfig.value.showWeather) {
    console.log('城市变更，重新获取天气:', newCity)
    fetchWeatherData()
  }
}, { immediate: true })

// 纯色/渐变背景样式
const solidBackgroundStyle = computed(() => {
  const { bgColor, bgGradient } = mergedConfig.value
  
  // 如果有渐变配置，使用渐变
  if (bgGradient && bgGradient.type) {
    return {
      background: createGradient(bgGradient),
      opacity: 1
    }
  }
  
  // 否则使用纯色背景
  return {
    backgroundColor: bgColor,
    opacity: 1
  }
})

// 创建渐变字符串的函数
function createGradient(gradientConfig) {
  if (!gradientConfig) return 'transparent'
  
  const { type, colors, angle = 0, shape = 'circle' } = gradientConfig
  
  if (type === 'linear') {
    // 线性渐变
    const colorStops = colors.map(color => 
      `${color.color} ${color.position * 100}%`
    ).join(', ')
    return `linear-gradient(${angle}deg, ${colorStops})`
  } else if (type === 'radial') {
    // 径向渐变
    const colorStops = colors.map(color => 
      `${color.color} ${color.position * 100}%`
    ).join(', ')
    return `radial-gradient(${shape}, ${colorStops})`
  }
  
  return 'transparent'
}

// 模糊背景的样式
const blurBackgroundStyle = computed(() => {
  const { backgroundImage, backgroundBlur, backgroundOpacity, backgroundBrightness } = mergedConfig.value
  return {
    backgroundImage: `url(${backgroundImage})`,
    filter: `blur(${backgroundBlur}px) brightness(${backgroundBrightness})`,
    opacity: backgroundOpacity
  }
})

// 包装容器的样式
const wrapperStyle = computed(() => {
  return {
    width: `${props.size}px`,
    height: `${props.size}px`,
    borderRadius: '10px',
    overflow: 'hidden',
    position: 'relative'
  }
})

// 绘图函数保持不变...
function drawLink(ctx, x, y, x2, y2, color, width, cap) {
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x2, y2)
  ctx.lineWidth = width
  ctx.strokeStyle = color
  ctx.lineCap = cap
  ctx.stroke()
}

function drawText(ctx, text, x, y, color) {
  ctx.fillStyle = color
  ctx.font = 'bold 26px "Microsoft YaHei", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, x, y)
}

function drawBall(ctx, x, y, r, color) {
  ctx.beginPath()
  ctx.fillStyle = color
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

// 绘制圆形的图片背景
function drawFaceImage(ctx, size) {
  const { faceImageOpacity } = mergedConfig.value
  const radius = size * 0.45
  
  // 保存当前状态
  ctx.save()
  
  // 创建圆形裁剪路径
  ctx.beginPath()
  ctx.arc(0, 0, radius, 0, Math.PI * 2)
  ctx.clip()
  
  // 设置透明度
  if (faceImageOpacity !== 1.0) {
    ctx.globalAlpha = faceImageOpacity
  }
  
  // 绘制图片，居中并填满圆形区域
  const img = faceImageCache.value
  if (img) {
    // 计算图片绘制尺寸，保持比例并填满圆形
    const imgWidth = img.width
    const imgHeight = img.height
    const scale = Math.max(radius * 2 / imgWidth, radius * 2 / imgHeight)
    const drawWidth = imgWidth * scale
    const drawHeight = imgHeight * scale
    const offsetX = -drawWidth / 2
    const offsetY = -drawHeight / 2
    
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
  }
  
  // 恢复状态
  ctx.restore()
}

function drawClock(ctx, size) {
  if (isUnmounted) return

  const w = size, h = size
  const r_hour = size * 0.15
  const r_minute = size * 0.3
  const r_second = size * 0.35
  const r_circle = size * 0.025
  const r_text = size * 0.35
  const deg = 2 * Math.PI

  // 清除画布，设置为完全透明
  ctx.clearRect(0, 0, w, h)
  ctx.save()
  ctx.translate(w / 2, h / 2)

  const date = new Date()
  const hour = (date.getHours() % 12) * (deg / 12) - deg / 4
  const minute = date.getMinutes() * (deg / 60) - deg / 4
  const second = date.getSeconds() * (deg / 60) - deg / 4

  // 绘制表盘背景（圆形区域）
  if (mergedConfig.value.showBackgroundCircle) {
    // 如果有表盘背景图片，优先使用图片
    if (faceImageCache.value) {
      drawFaceImage(ctx, size)
    } else {
      // 否则使用颜色背景
      drawBall(ctx, 0, 0, size * 0.45, mergedConfig.value.faceColor)
    }
  }

  // 绘制刻度线（整点刻度线+内部短线，中间有空白间隔）
  const outerRadius = size * 0.45     // 刻度外端半径
  const innerRadius = size * 0.42     // 刻度内端半径（长线起点）
  const blankSpace = size * 0.02      // 空白间距（可以根据需要调整）
  const shortLineLength = size * 0.09 // 短线长度

  for (let i = 1; i <= 60; i++) {
    const t = ((Math.PI * 2) / 60) * i - Math.PI / 2
    const cosT = Math.cos(t)
    const sinT = Math.sin(t)

    if (i % 5 === 0) {
      // 1. 外侧长线（整点刻度线）
      const x1_long = cosT * innerRadius
      const y1_long = sinT * innerRadius
      const x2_long = cosT * outerRadius
      const y2_long = sinT * outerRadius
      drawLink(ctx, x1_long, y1_long, x2_long, y2_long, mergedConfig.value.majorTickColor, 1.7, 'butt')

      // 2. 内部短线（在长线后面，中间有空白）
      // 短线的起点 = 长线起点 - 空白间隔
      // 短线的终点 = 短线起点 - 短线长度
      const shortLineStart = innerRadius - blankSpace
      const shortLineEnd = shortLineStart - shortLineLength
      
      const x1_short = cosT * shortLineStart
      const y1_short = sinT * shortLineStart
      const x2_short = cosT * shortLineEnd
      const y2_short = sinT * shortLineEnd
      drawLink(ctx, x1_short, y1_short, x2_short, y2_short, mergedConfig.value.majorTickColor, 1.5, 'round')
    } else {
      // 普通刻度：细线
      const x1 = cosT * innerRadius
      const y1 = sinT * innerRadius
      const x2 = cosT * outerRadius
      const y2 = sinT * outerRadius
      drawLink(ctx, x1, y1, x2, y2, mergedConfig.value.minorTickColor, 1.5, 'butt')
    }
  }

  // 绘制指针
  drawLink(ctx, 0, 0, r_hour * Math.cos(hour), r_hour * Math.sin(hour), 
           mergedConfig.value.hourColor, 5, 'round')
  drawLink(ctx, 0, 0, r_minute * Math.cos(minute), r_minute * Math.sin(minute), 
           mergedConfig.value.minuteColor, 5, 'round')
  drawLink(ctx, 0, 0, r_second * Math.cos(second), r_second * Math.sin(second), 
           mergedConfig.value.secondColor, 2, 'round')
  
  // 绘制中心点
  drawBall(ctx, 0, 0, r_circle, mergedConfig.value.centerDotColor)

  ctx.restore()
}

function animate() {
  if (isUnmounted) return

  const canvas = canvasRef.value
  if (canvas) {
    const ctx = canvas.getContext('2d')
    drawClock(ctx, props.size)
  }

  if (!isUnmounted) {
    animationId = requestAnimationFrame(animate)
  }
}

// 使用完全免费的天气API，无需注册
async function fetchWeatherData() {
  try {
    const city = mergedConfig.value.weatherCity || '深圳'
    
    // 使用 wttr.in 免费天气API（无需注册）
    const response = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1&lang=zh-cn`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    })
    
    if (!response.ok) {
      throw new Error(`HTTP错误: ${response.status}`)
    }
    
    const data = await response.json()
    
    // 提取当前天气数据
    const currentCondition = data.current_condition[0]
    
    // 获取中文天气描述，如果 lang_zh-cn 存在就使用，否则使用英文描述
    let condition = ''
    if (currentCondition['lang_zh-cn'] && currentCondition['lang_zh-cn'][0]) {
      condition = currentCondition['lang_zh-cn'][0].value
    } else if (currentCondition.weatherDesc && currentCondition.weatherDesc[0]) {
      condition = currentCondition.weatherDesc[0].value
    }
    
    // 获取城市名称
    let cityName = city
    if (data.nearest_area && data.nearest_area[0] && data.nearest_area[0].areaName && data.nearest_area[0].areaName[0]) {
      cityName = data.nearest_area[0].areaName[0].value
    }
    
    weatherData.value = {
      temp: currentCondition.temp_C, // 温度（摄氏度）
      condition: condition, // 天气描述（中文优先）
      city: mergedConfig.value.weatherCity, // 城市名称
      humidity: currentCondition.humidity, // 湿度
      windSpeed: currentCondition.windspeedKmph, // 风速（km/h）
      feelsLike: currentCondition.FeelsLikeC, // 体感温度
      pressure: currentCondition.pressure, // 气压
      visibility: currentCondition.visibility, // 能见度
      icon: '' // 这个API没有图标，我们用emoji代替
    }
    
    console.log('天气数据获取成功:', weatherData.value)
    
  } catch (error) {
    console.error('获取天气数据失败，使用备用方案:', error)
    // 使用备用方案：另一个免费API
    try {
      await fetchWeatherBackup()
    } catch (backupError) {
      console.error('备用天气API也失败，使用模拟数据:', backupError)
      // 最终使用模拟数据
      const city = mergedConfig.value.weatherCity || 'shenzhen'
      weatherData.value = getMockWeatherData(city)
    }
  }
}

// 备用天气API（也无需注册）
async function fetchWeatherBackup() {
  const city = mergedConfig.value.weatherCity || 'shenzhen'
  
  // 方案2：使用国内的免费天气API（Tianqi API）
  const response = await fetch(`https://api.oioweb.cn/api/weather/weather?city=${encodeURIComponent(city)}`)
  
  if (!response.ok) {
    throw new Error(`备用API错误: ${response.status}`)
  }
  
  const data = await response.json()
  
  if (data.code === 200) {
    const weather = data.result
    weatherData.value = {
      temp: weather.temperature, // 温度
      condition: weather.weather, // 天气
      city: weather.city, // 城市
      humidity: weather.humidity, // 湿度
      windSpeed: weather.windPower, // 风速
      icon: ''
    }
    console.log('备用天气API数据获取成功:', weatherData.value)
  } else {
    throw new Error('备用API返回错误')
  }
}

// 模拟天气数据（当所有API都不可用时使用）
function getMockWeatherData(city) {
  // 根据城市返回不同的模拟数据
  const mockData = {
    'shenzhen': { temp: '25', condition: '晴天', city: '深圳' },
    '深圳': { temp: '25', condition: '晴天', city: '深圳' },
    'beijing': { temp: '18', condition: '多云', city: '北京' },
    '北京': { temp: '18', condition: '多云', city: '北京' },
    'shanghai': { temp: '22', condition: '小雨', city: '上海' },
    '上海': { temp: '22', condition: '小雨', city: '上海' },
    'guangzhou': { temp: '27', condition: '晴转多云', city: '广州' },
    '广州': { temp: '27', condition: '晴转多云', city: '广州' },
    'hangzhou': { temp: '23', condition: '阴天', city: '杭州' },
    '杭州': { temp: '23', condition: '阴天', city: '杭州' },
    'chengdu': { temp: '20', condition: '雾', city: '成都' },
    '成都': { temp: '20', condition: '雾', city: '成都' },
    'wuhan': { temp: '24', condition: '多云', city: '武汉' },
    '武汉': { temp: '24', condition: '多云', city: '武汉' },
    'nanjing': { temp: '21', condition: '晴', city: '南京' },
    '南京': { temp: '21', condition: '晴', city: '南京' },
    'xian': { temp: '19', condition: '阴', city: '西安' },
    '西安': { temp: '19', condition: '阴', city: '西安' },
    'chongqing': { temp: '26', condition: '多云', city: '重庆' },
    '重庆': { temp: '26', condition: '多云', city: '重庆' }
  }
  
  // 转换为小写匹配
  const cityLower = city.toLowerCase()
  const cityChinese = Object.keys(mockData).find(key => 
    key === cityLower || mockData[key].city === city
  )
  
  const result = mockData[cityChinese || 'shenzhen'] || {
    temp: '23',
    condition: '晴',
    city: city
  }
  
  console.log('使用模拟天气数据:', result)
  return result
}

// 定时器ID
let weatherTimer = null

onMounted(() => {
  isUnmounted = false
  const canvas = canvasRef.value
  if (canvas) {
    canvas.width = props.size
    canvas.height = props.size
    // 设置 canvas 为完全透明
    canvas.style.backgroundColor = 'transparent'
    canvas.style.position = 'relative'
    animate()
  }
  
  // 如果显示天气，则获取天气数据
  if (mergedConfig.value.showWeather) {
    fetchWeatherData()
    
    // 如果启用自动更新，则设置定时器
    if (mergedConfig.value.autoUpdateWeather) {
      const interval = (mergedConfig.value.updateInterval || 30) * 60 * 1000
      weatherTimer = setInterval(() => {
        if (mergedConfig.value.showWeather) {
          console.log('定时更新天气数据')
          fetchWeatherData()
        }
      }, interval)
    }
  }
})

onBeforeUnmount(() => {
  isUnmounted = true
  
  // 清除动画
  if (animationId) {
    cancelAnimationFrame(animationId)
    animationId = null
  }
  
  // 清除天气定时器
  if (weatherTimer) {
    clearInterval(weatherTimer)
    weatherTimer = null
  }
  
  faceImageCache.value = null
})

watch(() => props.size, () => {
  const canvas = canvasRef.value
  if (canvas) {
    canvas.width = props.size
    canvas.height = props.size
  }
})

watch(() => props.config, () => {
  // 配置变化时不需要重启动画
}, { deep: true })
</script>

<style lang="less" scoped>
.canvas-clock-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  position: relative;
  
  .time-text{
    position: absolute;
    left: 0px;
    top: 30px;
    // 旋转角度
    transform: rotate(-45deg);
    font-size: 20px;
    color: var(--leleo-vcard-color);
    z-index: 4;
    font-weight: 700;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }
  .date-text{
    position: absolute;
    right: -6px;
    top: 38px;
    // 旋转角度
    transform: rotate(45deg);
    font-size: 12px;
    color: var(--leleo-vcard-color);
    z-index: 4;
    font-weight: 600;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
  }
  .weekday-text{
    position: absolute;
    left: 15px;
    bottom: 30px;
    // 旋转角度
    transform: rotate(45deg);
    font-size: 18px;
    color: var(--leleo-vcard-color);
    z-index: 4;
    font-weight: 700;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }
  
  .weather-info {
    position: absolute;
    right: 4px;
    bottom: 14px;
    // 旋转角度
    transform: rotate(-45deg);
    z-index: 4;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    
    .weather-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      
      .weather-emoji {
        font-size: 24px;
        line-height: 1;
        filter: drop-shadow(1px 1px 1px rgba(0, 0, 0, 0.3));
      }
      
      .weather-temp {
        font-size: 22px;
        font-weight: 700;
        color: var(--leleo-vcard-color);
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
        line-height: 1;
      }
    }
    
    .weather-condition {
      font-size: 10px;
      font-weight: 600;
      color: var(--leleo-vcard-color);
      text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.2);
      margin: auto;
    }
  }
  
  .solid-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
    border-radius: 10px;
  }
  
  .blur-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    z-index: 2;
    border-radius: 20px;
  }
  
  .canvas-clock {
    display: block;
    background-color: transparent !important;
    position: relative;
    z-index: 3;
  }
}
</style>