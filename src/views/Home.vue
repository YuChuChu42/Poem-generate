<template>
  <div class="max-w-4xl mx-auto">
    <!-- 标题区域 -->
    <div class="text-center mb-12 animate-fade-in">
      <h1 class="text-5xl font-bold text-poetry-primary mb-4 text-shadow">
        输入心情，生成诗句
      </h1>
      <p class="text-ink-600 text-lg">
        让AI为你的情绪谱写一首专属的诗
      </p>
    </div>

    <!-- 输入区域 -->
    <div class="card mb-8">
      <div class="space-y-6">
        <!-- 心情选择 -->
        <div>
          <label class="block text-ink-700 font-semibold mb-3">选择心情</label>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
            <button
              v-for="mood in moods"
              :key="mood.name"
              @click="selectedMood = mood.name"
              :class="[
                'py-3 px-4 rounded-lg transition-all duration-300 font-medium',
                selectedMood === mood.name
                  ? 'bg-poetry-primary text-white shadow-lg scale-105'
                  : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
              ]"
            >
              {{ mood.icon }} {{ mood.name }}
            </button>
          </div>
        </div>

        <!-- 关键词输入 -->
        <div>
          <label class="block text-ink-700 font-semibold mb-3">输入关键词</label>
          <div class="flex space-x-2 mb-3">
            <input
              v-model="keywordInput"
              @keyup.enter="addKeyword"
              type="text"
              placeholder="如：月亮、思念、秋天..."
              class="flex-1 px-4 py-3 rounded-lg border-2 border-ink-200 focus:border-poetry-primary focus:outline-none transition-colors"
            />
            <button @click="addKeyword" class="btn-primary">
              添加
            </button>
          </div>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="(keyword, index) in keywords"
              :key="index"
              class="px-3 py-1 bg-poetry-accent text-poetry-primary rounded-full text-sm flex items-center space-x-2"
            >
              <span>{{ keyword }}</span>
              <button @click="removeKeyword(index)" class="hover:text-red-600">
                ×
              </button>
            </span>
          </div>
        </div>

        <!-- 风格选择 -->
        <div>
          <label class="block text-ink-700 font-semibold mb-3">诗歌风格</label>
          <div class="flex space-x-3">
            <button
              v-for="style in styles"
              :key="style.value"
              @click="selectedStyle = style.value"
              :class="[
                'px-4 py-2 rounded-lg transition-all font-medium',
                selectedStyle === style.value
                  ? 'bg-poetry-secondary text-white'
                  : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
              ]"
            >
              {{ style.label }}
            </button>
          </div>
        </div>

        <!-- 生成按钮 -->
        <button
          @click="handleGenerate"
          :disabled="loading || !selectedMood || keywords.length === 0"
          class="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="loading">生成中...</span>
          <span v-else>✨ 生成诗句</span>
        </button>
      </div>
    </div>

    <!-- 生成结果 -->
    <transition name="slide-up">
      <div v-if="generatedPoem" class="card bg-gradient-to-br from-poetry-accent/20 to-white">
        <div class="flex justify-between items-start mb-6">
          <h3 class="text-2xl font-bold text-poetry-primary">你的诗句</h3>
          <div class="flex space-x-2">
            <button @click="handleSave" class="btn-secondary">
              💾 保存
            </button>
            <button @click="handleRegenerate" class="btn-secondary">
              🔄 重新生成
            </button>
          </div>
        </div>

        <div class="poem-text text-2xl leading-loose mb-6 p-6 bg-white/50 rounded-lg">
          {{ generatedPoem }}
        </div>

        <div class="grid grid-cols-3 gap-4 text-center">
          <div v-for="(value, key) in currentEmotion" :key="key" class="p-3 bg-white/70 rounded-lg">
            <div class="text-sm text-ink-600 mb-1">{{ getEmotionLabel(key) }}</div>
            <div class="text-lg font-bold text-poetry-primary">{{ value }}%</div>
          </div>
        </div>
      </div>
    </transition>

    <!-- 最近作品 -->
    <div v-if="recentPoems.length > 0" class="mt-12">
      <h3 class="text-2xl font-bold text-poetry-primary mb-6">最近创作</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PoemCard
          v-for="poem in recentPoems"
          :key="poem.id"
          :poem="poem"
          @click="viewPoem(poem)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { usePoemStore } from '@/stores/poemStore'
import { generatePoem, analyzeEmotion } from '@/services/openai'
import PoemCard from '@/components/PoemCard.vue'
import type { Poem, EmotionScore } from '@/types'

const poemStore = usePoemStore()

const moods = [
  { name: '快乐', icon: '😊' },
  { name: '悲伤', icon: '😢' },
  { name: '愤怒', icon: '😠' },
  { name: '恐惧', icon: '😨' },
  { name: '爱恋', icon: '❤️' },
  { name: '忧郁', icon: '😔' }
]

const styles = [
  { value: 'classic', label: '古典' },
  { value: 'modern', label: '现代' },
  { value: 'free', label: '自由' }
]

const selectedMood = ref('')
const keywords = ref<string[]>([])
const keywordInput = ref('')
const selectedStyle = ref<'classic' | 'modern' | 'free'>('classic')
const loading = ref(false)
const generatedPoem = ref('')
const currentEmotion = ref<EmotionScore | null>(null)

const recentPoems = computed(() => {
  return poemStore.sortedPoems.slice(0, 4)
})

function addKeyword() {
  if (keywordInput.value.trim() && keywords.value.length < 5) {
    keywords.value.push(keywordInput.value.trim())
    keywordInput.value = ''
  }
}

function removeKeyword(index: number) {
  keywords.value.splice(index, 1)
}

async function handleGenerate() {
  if (!selectedMood.value || keywords.value.length === 0) return

  loading.value = true
  poemStore.setLoading(true)

  try {
    const poem = await generatePoem({
      mood: selectedMood.value,
      keywords: keywords.value,
      style: selectedStyle.value
    })

    generatedPoem.value = poem
    currentEmotion.value = analyzeEmotion(poem, selectedMood.value)
  } catch (error) {
    console.error('生成失败:', error)
    poemStore.setError('生成诗句失败，请重试')
  } finally {
    loading.value = false
    poemStore.setLoading(false)
  }
}

async function handleRegenerate() {
  await handleGenerate()
}

function handleSave() {
  if (!generatedPoem.value || !currentEmotion.value) return

  const poem: Poem = {
    id: Date.now().toString(),
    content: generatedPoem.value,
    mood: selectedMood.value,
    keywords: [...keywords.value],
    emotion: currentEmotion.value,
    timestamp: Date.now(),
    author: '我'
  }

  poemStore.addPoem(poem)
  alert('诗句已保存到留墨墙！')
}

function viewPoem(poem: Poem) {
  poemStore.setCurrentPoem(poem)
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
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.5s ease;
}

.slide-up-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.slide-up-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}
</style>


