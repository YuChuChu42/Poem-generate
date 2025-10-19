export interface Poem {
  id: string
  content: string
  mood: string
  keywords: string[]
  emotion: EmotionScore
  timestamp: number
  author?: string
}

export interface EmotionScore {
  joy: number
  sadness: number
  anger: number
  fear: number
  love: number
  melancholy: number
}

export interface Comment {
  id: string
  poemId: string
  content: string
  author: string
  timestamp: number
}

export interface GenerateRequest {
  mood: string
  keywords: string[]
  style?: 'classic' | 'modern' | 'free'
}

export interface AnalyticsData {
  totalPoems: number
  emotionDistribution: EmotionScore
  wordCloud: WordCloudItem[]
  timelineData: TimelineItem[]
}

export interface WordCloudItem {
  name: string
  value: number
}

export interface TimelineItem {
  date: string
  count: number
  mood: string
}


