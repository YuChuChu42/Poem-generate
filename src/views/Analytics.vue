<template>
  <div class="max-w-7xl mx-auto">
    <!-- 标题 -->
    <div class="text-center mb-12">
      <h1 class="text-5xl font-bold text-poetry-primary mb-4 text-shadow">
        数据洞察
      </h1>
      <p class="text-ink-600 text-lg">
        用数据解读你的诗意世界
      </p>
    </div>

    <div v-if="poemStore.totalPoems === 0" class="text-center py-16">
      <div class="text-6xl mb-4">📊</div>
      <p class="text-xl text-ink-600 mb-4">暂无数据</p>
      <p class="text-ink-500 mb-6">创作几首诗后，这里将展示你的创作分析</p>
      <router-link to="/" class="btn-primary">
        去创作
      </router-link>
    </div>

    <div v-else class="space-y-8">
      <!-- 情感分布雷达图 -->
      <div class="card">
        <h3 class="text-2xl font-bold text-poetry-primary mb-6">情感分布</h3>
        <div ref="emotionChartRef" class="w-full h-96"></div>
      </div>

      <!-- 词汇云图 -->
      <div class="card">
        <h3 class="text-2xl font-bold text-poetry-primary mb-6">关键词云图</h3>
        <div ref="wordCloudRef" class="w-full h-96"></div>
      </div>

      <!-- 创作时间线 -->
      <div class="card">
        <h3 class="text-2xl font-bold text-poetry-primary mb-6">创作时间线</h3>
        <div ref="timelineChartRef" class="w-full h-96"></div>
      </div>

      <!-- 心情分布饼图 -->
      <div class="card">
        <h3 class="text-2xl font-bold text-poetry-primary mb-6">心情分布</h3>
        <div ref="moodChartRef" class="w-full h-96"></div>
      </div>

      <!-- 统计卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="card text-center bg-gradient-to-br from-blue-50 to-white">
          <div class="text-4xl mb-2">📝</div>
          <div class="text-3xl font-bold text-poetry-primary mb-1">
            {{ poemStore.totalPoems }}
          </div>
          <div class="text-ink-600">总创作数</div>
        </div>
        <div class="card text-center bg-gradient-to-br from-purple-50 to-white">
          <div class="text-4xl mb-2">🔤</div>
          <div class="text-3xl font-bold text-poetry-primary mb-1">
            {{ totalWords }}
          </div>
          <div class="text-ink-600">总字数</div>
        </div>
        <div class="card text-center bg-gradient-to-br from-pink-50 to-white">
          <div class="text-4xl mb-2">🏷️</div>
          <div class="text-3xl font-bold text-poetry-primary mb-1">
            {{ uniqueKeywords }}
          </div>
          <div class="text-ink-600">独特关键词</div>
        </div>
        <div class="card text-center bg-gradient-to-br from-yellow-50 to-white">
          <div class="text-4xl mb-2">📅</div>
          <div class="text-3xl font-bold text-poetry-primary mb-1">
            {{ activeDays }}
          </div>
          <div class="text-ink-600">创作天数</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { usePoemStore } from '@/stores/poemStore'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'

const poemStore = usePoemStore()

const emotionChartRef = ref<HTMLElement | null>(null)
const wordCloudRef = ref<HTMLElement | null>(null)
const timelineChartRef = ref<HTMLElement | null>(null)
const moodChartRef = ref<HTMLElement | null>(null)

let emotionChart: echarts.ECharts | null = null
let wordCloudChart: echarts.ECharts | null = null
let timelineChart: echarts.ECharts | null = null
let moodChart: echarts.ECharts | null = null

const totalWords = computed(() => {
  return poemStore.poems.reduce((sum, p) => sum + p.content.length, 0)
})

const uniqueKeywords = computed(() => {
  return new Set(poemStore.poems.flatMap(p => p.keywords)).size
})

const activeDays = computed(() => {
  const dates = poemStore.poems.map(p => {
    const date = new Date(p.timestamp)
    return date.toDateString()
  })
  return new Set(dates).size
})

function initEmotionChart() {
  if (!emotionChartRef.value) return

  emotionChart = echarts.init(emotionChartRef.value)
  
  const avgEmotion = poemStore.averageEmotion
  
  const option: EChartsOption = {
    tooltip: {},
    radar: {
      indicator: [
        { name: '欢喜', max: 100 },
        { name: '悲伤', max: 100 },
        { name: '愤怒', max: 100 },
        { name: '恐惧', max: 100 },
        { name: '爱恋', max: 100 },
        { name: '忧郁', max: 100 }
      ],
      shape: 'circle',
      splitNumber: 5,
      axisName: {
        color: '#8B4513',
        fontSize: 14
      },
      splitLine: {
        lineStyle: {
          color: ['#DEB887', '#DEB887', '#DEB887', '#DEB887', '#DEB887']
        }
      },
      splitArea: {
        show: true,
        areaStyle: {
          color: ['rgba(139, 69, 19, 0.05)', 'rgba(139, 69, 19, 0.1)']
        }
      }
    },
    series: [{
      type: 'radar',
      data: [{
        value: [
          avgEmotion.joy,
          avgEmotion.sadness,
          avgEmotion.anger,
          avgEmotion.fear,
          avgEmotion.love,
          avgEmotion.melancholy
        ],
        name: '平均情感',
        areaStyle: {
          color: 'rgba(139, 69, 19, 0.3)'
        },
        lineStyle: {
          color: '#8B4513',
          width: 2
        }
      }]
    }]
  }
  
  emotionChart.setOption(option)
}

function initWordCloud() {
  if (!wordCloudRef.value) return

  wordCloudChart = echarts.init(wordCloudRef.value)
  
  // 统计关键词频率
  const keywordCount: Record<string, number> = {}
  poemStore.poems.forEach(poem => {
    poem.keywords.forEach(keyword => {
      keywordCount[keyword] = (keywordCount[keyword] || 0) + 1
    })
  })
  
  const data = Object.entries(keywordCount)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 30)
  
  const option: EChartsOption = {
    tooltip: {
      trigger: 'item'
    },
    series: [{
      type: 'treemap',
      data: data,
      label: {
        show: true,
        formatter: '{b}\n{c}次'
      },
      itemStyle: {
        borderColor: '#fff',
        borderWidth: 2,
        gapWidth: 2
      },
      levels: [{
        itemStyle: {
          borderColor: '#fff',
          borderWidth: 2,
          gapWidth: 2
        },
        upperLabel: {
          show: false
        }
      }, {
        itemStyle: {
          borderColor: '#8B4513',
          borderWidth: 1,
          gapWidth: 1
        },
        emphasis: {
          itemStyle: {
            borderColor: '#CD853F'
          }
        }
      }],
      breadcrumb: {
        show: false
      }
    }]
  }
  
  wordCloudChart.setOption(option)
}

function initTimelineChart() {
  if (!timelineChartRef.value) return

  timelineChart = echarts.init(timelineChartRef.value)
  
  // 按日期统计
  const dateCount: Record<string, number> = {}
  poemStore.poems.forEach(poem => {
    const date = new Date(poem.timestamp).toLocaleDateString('zh-CN')
    dateCount[date] = (dateCount[date] || 0) + 1
  })
  
  const dates = Object.keys(dateCount).sort()
  const values = dates.map(date => dateCount[date])
  
  const option: EChartsOption = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: dates,
      axisLabel: {
        rotate: 45,
        color: '#6c757d'
      }
    },
    yAxis: {
      type: 'value',
      name: '创作数量',
      axisLabel: {
        color: '#6c757d'
      }
    },
    series: [{
      data: values,
      type: 'line',
      smooth: true,
      areaStyle: {
        color: 'rgba(139, 69, 19, 0.2)'
      },
      lineStyle: {
        color: '#8B4513',
        width: 3
      },
      itemStyle: {
        color: '#CD853F'
      }
    }]
  }
  
  timelineChart.setOption(option)
}

function initMoodChart() {
  if (!moodChartRef.value) return

  moodChart = echarts.init(moodChartRef.value)
  
  // 统计心情分布
  const moodCount: Record<string, number> = {}
  poemStore.poems.forEach(poem => {
    moodCount[poem.mood] = (moodCount[poem.mood] || 0) + 1
  })
  
  const data = Object.entries(moodCount).map(([name, value]) => ({
    name,
    value
  }))
  
  const option: EChartsOption = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: {
        show: true,
        formatter: '{b}: {d}%'
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 16,
          fontWeight: 'bold'
        }
      },
      data: data,
      color: ['#8B4513', '#CD853F', '#DEB887', '#F4A460', '#D2691E', '#A0522D']
    }]
  }
  
  moodChart.setOption(option)
}

function initCharts() {
  if (poemStore.totalPoems === 0) return
  
  nextTick(() => {
    initEmotionChart()
    initWordCloud()
    initTimelineChart()
    initMoodChart()
  })
}

function resizeCharts() {
  emotionChart?.resize()
  wordCloudChart?.resize()
  timelineChart?.resize()
  moodChart?.resize()
}

onMounted(() => {
  poemStore.loadFromLocalStorage()
  initCharts()
  
  window.addEventListener('resize', resizeCharts)
})

watch(() => poemStore.totalPoems, () => {
  initCharts()
})
</script>


