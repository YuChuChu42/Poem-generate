<template>
  <div class="card group hover:scale-[1.02] cursor-pointer" @click="$emit('click')">
    <div class="flex justify-between items-start mb-4">
      <div class="flex-1">
        <div class="flex items-center space-x-2 mb-2">
          <span class="text-sm text-ink-600">{{ formatDate(poem.timestamp) }}</span>
          <span class="px-2 py-1 bg-poetry-accent/30 text-poetry-primary rounded-full text-xs">
            {{ poem.mood }}
          </span>
        </div>
        <div class="flex flex-wrap gap-2">
          <span 
            v-for="keyword in poem.keywords" 
            :key="keyword"
            class="text-xs px-2 py-1 bg-ink-100 text-ink-700 rounded"
          >
            #{{ keyword }}
          </span>
        </div>
      </div>
      <button 
        @click.stop="$emit('delete', poem.id)"
        class="opacity-0 group-hover:opacity-100 transition-opacity text-ink-400 hover:text-red-500"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>

    <div class="poem-text whitespace-pre-line mb-4">
      {{ poem.content }}
    </div>

    <div class="flex items-center justify-between pt-4 border-t border-ink-200">
      <div class="flex space-x-4 text-sm text-ink-600">
        <div class="flex items-center space-x-1">
          <span>❤️</span>
          <span>{{ getDominantEmotion(poem.emotion) }}</span>
        </div>
      </div>
      <div class="text-xs text-ink-500">
        {{ poem.author || '佚名' }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Poem, EmotionScore } from '@/types'

interface Props {
  poem: Poem
}

defineProps<Props>()
defineEmits<{
  click: []
  delete: [id: string]
}>()

function formatDate(timestamp: number): string {
  const date = new Date(timestamp)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function getDominantEmotion(emotion: EmotionScore): string {
  const emotions = Object.entries(emotion)
  const max = emotions.reduce((prev, current) => 
    current[1] > prev[1] ? current : prev
  )
  
  const emotionMap: Record<string, string> = {
    joy: '欢喜',
    sadness: '悲伤',
    anger: '愤怒',
    fear: '恐惧',
    love: '爱恋',
    melancholy: '忧郁'
  }
  
  return emotionMap[max[0]] || '平静'
}
</script>


