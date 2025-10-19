import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Poem, Comment, EmotionScore } from '@/types'

export const usePoemStore = defineStore('poem', () => {
  // State
  const poems = ref<Poem[]>([])
  const comments = ref<Comment[]>([])
  const currentPoem = ref<Poem | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const sortedPoems = computed(() => {
    return [...poems.value].sort((a, b) => b.timestamp - a.timestamp)
  })

  const getCommentsByPoemId = computed(() => {
    return (poemId: string) => {
      return comments.value
        .filter(c => c.poemId === poemId)
        .sort((a, b) => b.timestamp - a.timestamp)
    }
  })

  const totalPoems = computed(() => poems.value.length)

  const averageEmotion = computed((): EmotionScore => {
    if (poems.value.length === 0) {
      return { joy: 0, sadness: 0, anger: 0, fear: 0, love: 0, melancholy: 0 }
    }

    const sum = poems.value.reduce((acc, poem) => {
      return {
        joy: acc.joy + poem.emotion.joy,
        sadness: acc.sadness + poem.emotion.sadness,
        anger: acc.anger + poem.emotion.anger,
        fear: acc.fear + poem.emotion.fear,
        love: acc.love + poem.emotion.love,
        melancholy: acc.melancholy + poem.emotion.melancholy,
      }
    }, { joy: 0, sadness: 0, anger: 0, fear: 0, love: 0, melancholy: 0 })

    const count = poems.value.length
    return {
      joy: sum.joy / count,
      sadness: sum.sadness / count,
      anger: sum.anger / count,
      fear: sum.fear / count,
      love: sum.love / count,
      melancholy: sum.melancholy / count,
    }
  })

  // Actions
  function addPoem(poem: Poem) {
    poems.value.push(poem)
    currentPoem.value = poem
    saveToLocalStorage()
  }

  function deletePoem(id: string) {
    poems.value = poems.value.filter(p => p.id !== id)
    comments.value = comments.value.filter(c => c.poemId !== id)
    saveToLocalStorage()
  }

  function addComment(comment: Comment) {
    comments.value.push(comment)
    saveToLocalStorage()
  }

  function saveToLocalStorage() {
    localStorage.setItem('poems', JSON.stringify(poems.value))
    localStorage.setItem('comments', JSON.stringify(comments.value))
  }

  function loadFromLocalStorage() {
    const savedPoems = localStorage.getItem('poems')
    const savedComments = localStorage.getItem('comments')
    
    if (savedPoems) {
      poems.value = JSON.parse(savedPoems)
    }
    if (savedComments) {
      comments.value = JSON.parse(savedComments)
    }
  }

  function setLoading(value: boolean) {
    loading.value = value
  }

  function setError(message: string | null) {
    error.value = message
  }

  function setCurrentPoem(poem: Poem | null) {
    currentPoem.value = poem
  }

  return {
    poems,
    comments,
    currentPoem,
    loading,
    error,
    sortedPoems,
    getCommentsByPoemId,
    totalPoems,
    averageEmotion,
    addPoem,
    deletePoem,
    addComment,
    loadFromLocalStorage,
    setLoading,
    setError,
    setCurrentPoem,
  }
})


