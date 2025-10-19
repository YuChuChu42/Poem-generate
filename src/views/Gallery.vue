<template>
  <div class="max-w-6xl mx-auto">
    <!-- 标题 -->
    <div class="text-center mb-12">
      <h1 class="text-5xl font-bold text-poetry-primary mb-4 text-shadow">
        留墨墙
      </h1>
      <p class="text-ink-600 text-lg">
        每一首诗，都是心灵的印记
      </p>
    </div>

    <!-- 统计信息 -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="card text-center">
        <div class="text-4xl font-bold text-poetry-primary mb-2">
          {{ poemStore.totalPoems }}
        </div>
        <div class="text-ink-600">作品总数</div>
      </div>
      <div class="card text-center">
        <div class="text-4xl font-bold text-poetry-primary mb-2">
          {{ mostFrequentMood }}
        </div>
        <div class="text-ink-600">最常见心情</div>
      </div>
      <div class="card text-center">
        <div class="text-4xl font-bold text-poetry-primary mb-2">
          {{ totalKeywords }}
        </div>
        <div class="text-ink-600">关键词数量</div>
      </div>
      <div class="card text-center">
        <div class="text-4xl font-bold text-poetry-primary mb-2">
          {{ averagePoemLength }}
        </div>
        <div class="text-ink-600">平均字数</div>
      </div>
    </div>

    <!-- 筛选 -->
    <div class="card mb-8">
      <div class="flex flex-wrap items-center gap-4">
        <div class="flex items-center space-x-2">
          <label class="text-ink-700 font-medium">筛选：</label>
          <select
            v-model="filterMood"
            class="px-4 py-2 rounded-lg border-2 border-ink-200 focus:border-poetry-primary focus:outline-none"
          >
            <option value="">全部心情</option>
            <option v-for="mood in uniqueMoods" :key="mood" :value="mood">
              {{ mood }}
            </option>
          </select>
        </div>
        <div class="flex items-center space-x-2">
          <label class="text-ink-700 font-medium">排序：</label>
          <select
            v-model="sortBy"
            class="px-4 py-2 rounded-lg border-2 border-ink-200 focus:border-poetry-primary focus:outline-none"
          >
            <option value="time">时间</option>
            <option value="mood">心情</option>
          </select>
        </div>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="搜索关键词..."
          class="flex-1 px-4 py-2 rounded-lg border-2 border-ink-200 focus:border-poetry-primary focus:outline-none"
        />
      </div>
    </div>

    <!-- 作品列表 -->
    <div v-if="filteredPoems.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <PoemCard
        v-for="poem in filteredPoems"
        :key="poem.id"
        :poem="poem"
        @click="selectPoem(poem)"
        @delete="handleDelete"
      />
    </div>

    <!-- 空状态 -->
    <div v-else class="text-center py-16">
      <div class="text-6xl mb-4">📝</div>
      <p class="text-xl text-ink-600 mb-4">还没有作品</p>
      <router-link to="/" class="btn-primary">
        去创作第一首诗
      </router-link>
    </div>

    <!-- 详情弹窗 -->
    <transition name="modal">
      <div
        v-if="selectedPoem"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        @click.self="selectedPoem = null"
      >
        <div class="card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div class="flex justify-between items-start mb-6">
            <h3 class="text-2xl font-bold text-poetry-primary">诗句详情</h3>
            <button
              @click="selectedPoem = null"
              class="text-ink-400 hover:text-ink-700 text-2xl"
            >
              ×
            </button>
          </div>

          <div class="poem-text text-2xl leading-loose mb-6 p-6 bg-gradient-to-br from-poetry-accent/20 to-transparent rounded-lg">
            {{ selectedPoem.content }}
          </div>

          <div class="space-y-4 mb-6">
            <div>
              <span class="text-ink-600 font-medium">心情：</span>
              <span class="px-3 py-1 bg-poetry-accent/30 text-poetry-primary rounded-full text-sm ml-2">
                {{ selectedPoem.mood }}
              </span>
            </div>
            <div>
              <span class="text-ink-600 font-medium">关键词：</span>
              <span
                v-for="keyword in selectedPoem.keywords"
                :key="keyword"
                class="px-2 py-1 bg-ink-100 text-ink-700 rounded text-sm ml-2"
              >
                #{{ keyword }}
              </span>
            </div>
            <div>
              <span class="text-ink-600 font-medium">创作时间：</span>
              <span class="text-ink-700 ml-2">
                {{ formatFullDate(selectedPoem.timestamp) }}
              </span>
            </div>
          </div>

          <!-- 情感分析 -->
          <div class="mb-6">
            <h4 class="text-lg font-semibold text-ink-700 mb-3">情感分析</h4>
            <div class="space-y-2">
              <div v-for="(value, key) in selectedPoem.emotion" :key="key" class="flex items-center">
                <span class="w-20 text-sm text-ink-600">{{ getEmotionLabel(key) }}</span>
                <div class="flex-1 bg-ink-100 rounded-full h-4 overflow-hidden">
                  <div
                    class="h-full bg-poetry-primary transition-all duration-500"
                    :style="{ width: `${value}%` }"
                  />
                </div>
                <span class="w-12 text-right text-sm text-ink-700 ml-2">{{ value }}%</span>
              </div>
            </div>
          </div>

          <!-- 评论区 -->
          <div>
            <h4 class="text-lg font-semibold text-ink-700 mb-3">
              评论 ({{ poemComments.length }})
            </h4>
            <div class="mb-4">
              <textarea
                v-model="commentInput"
                placeholder="写下你的感受..."
                class="w-full px-4 py-3 rounded-lg border-2 border-ink-200 focus:border-poetry-primary focus:outline-none resize-none"
                rows="3"
              />
              <button @click="addComment" class="btn-primary mt-2">
                发表评论
              </button>
            </div>
            <div class="space-y-3 max-h-64 overflow-y-auto">
              <div
                v-for="comment in poemComments"
                :key="comment.id"
                class="p-3 bg-ink-50 rounded-lg"
              >
                <div class="flex justify-between items-start mb-2">
                  <span class="font-medium text-ink-700">{{ comment.author }}</span>
                  <span class="text-xs text-ink-500">
                    {{ formatDate(comment.timestamp) }}
                  </span>
                </div>
                <p class="text-ink-600">{{ comment.content }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { usePoemStore } from '@/stores/poemStore'
import PoemCard from '@/components/PoemCard.vue'
import type { Poem, Comment } from '@/types'

const poemStore = usePoemStore()

const filterMood = ref('')
const sortBy = ref('time')
const searchQuery = ref('')
const selectedPoem = ref<Poem | null>(null)
const commentInput = ref('')

const filteredPoems = computed(() => {
  let poems = [...poemStore.sortedPoems]

  // 筛选心情
  if (filterMood.value) {
    poems = poems.filter(p => p.mood === filterMood.value)
  }

  // 搜索关键词
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    poems = poems.filter(p =>
      p.content.toLowerCase().includes(query) ||
      p.keywords.some(k => k.toLowerCase().includes(query))
    )
  }

  // 排序
  if (sortBy.value === 'mood') {
    poems.sort((a, b) => a.mood.localeCompare(b.mood))
  }

  return poems
})

const uniqueMoods = computed(() => {
  return [...new Set(poemStore.poems.map(p => p.mood))]
})

const mostFrequentMood = computed(() => {
  if (poemStore.poems.length === 0) return '暂无'
  const moodCount = poemStore.poems.reduce((acc, poem) => {
    acc[poem.mood] = (acc[poem.mood] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  const max = Object.entries(moodCount).reduce((prev, current) =>
    current[1] > prev[1] ? current : prev
  )
  return max[0]
})

const totalKeywords = computed(() => {
  return new Set(poemStore.poems.flatMap(p => p.keywords)).size
})

const averagePoemLength = computed(() => {
  if (poemStore.poems.length === 0) return 0
  const total = poemStore.poems.reduce((sum, p) => sum + p.content.length, 0)
  return Math.round(total / poemStore.poems.length)
})

const poemComments = computed(() => {
  if (!selectedPoem.value) return []
  return poemStore.getCommentsByPoemId(selectedPoem.value.id)
})

function selectPoem(poem: Poem) {
  selectedPoem.value = poem
}

function handleDelete(id: string) {
  if (confirm('确定要删除这首诗吗？')) {
    poemStore.deletePoem(id)
  }
}

function addComment() {
  if (!selectedPoem.value || !commentInput.value.trim()) return

  const comment: Comment = {
    id: Date.now().toString(),
    poemId: selectedPoem.value.id,
    content: commentInput.value.trim(),
    author: '我',
    timestamp: Date.now()
  }

  poemStore.addComment(comment)
  commentInput.value = ''
}

function formatDate(timestamp: number): string {
  const date = new Date(timestamp)
  return date.toLocaleDateString('zh-CN')
}

function formatFullDate(timestamp: number): string {
  const date = new Date(timestamp)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function getEmotionLabel(key: string): string {
  const labels: Record<string, string> = {
    joy: '欢喜',
    sadness: '悲伤',
    anger: '愤怒',
    fear: '恐惧',
    love: '爱恋',
    melancholy: '忧郁'
  }
  return labels[key] || key
}

onMounted(() => {
  poemStore.loadFromLocalStorage()
})
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .card,
.modal-leave-active .card {
  transition: transform 0.3s ease;
}

.modal-enter-from .card,
.modal-leave-to .card {
  transform: scale(0.9);
}
</style>


