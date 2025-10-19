import type { GenerateRequest, EmotionScore } from '@/types'

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY || ''
const API_URL = 'https://api.openai.com/v1/chat/completions'

export async function generatePoem(request: GenerateRequest): Promise<string> {
  if (!API_KEY) {
    // 如果没有 API Key，返回模拟数据
    return generateMockPoem(request)
  }

  try {
    const prompt = buildPrompt(request)
    
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: '你是一位精通中国古典诗词的诗人，擅长根据情绪和意象创作优美的诗句。'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 200
      })
    })

    if (!response.ok) {
      throw new Error('API 请求失败')
    }

    const data = await response.json()
    return data.choices[0].message.content.trim()
  } catch (error) {
    console.error('生成诗句失败:', error)
    return generateMockPoem(request)
  }
}

export function analyzeEmotion(poem: string, mood: string): EmotionScore {
  // 简化的情感分析算法
  const emotions: EmotionScore = {
    joy: 0,
    sadness: 0,
    anger: 0,
    fear: 0,
    love: 0,
    melancholy: 0
  }

  // 关键词匹配
  const joyWords = ['喜', '乐', '欢', '笑', '悦', '兴', '春', '花', '明', '光']
  const sadWords = ['悲', '哀', '泪', '离', '别', '愁', '恨', '秋', '雨', '冷']
  const loveWords = ['爱', '情', '恋', '思', '念', '相', '君', '卿', '心', '意']
  const melancholyWords = ['寂', '孤', '独', '空', '静', '夜', '月', '梦', '忆', '远']

  joyWords.forEach(word => {
    if (poem.includes(word)) emotions.joy += 10
  })
  sadWords.forEach(word => {
    if (poem.includes(word)) emotions.sadness += 10
  })
  loveWords.forEach(word => {
    if (poem.includes(word)) emotions.love += 10
  })
  melancholyWords.forEach(word => {
    if (poem.includes(word)) emotions.melancholy += 10
  })

  // 基于心情的基础分数
  const moodMap: Record<string, keyof EmotionScore> = {
    '快乐': 'joy',
    '悲伤': 'sadness',
    '愤怒': 'anger',
    '恐惧': 'fear',
    '爱恋': 'love',
    '忧郁': 'melancholy'
  }

  const emotionKey = moodMap[mood] || 'melancholy'
  emotions[emotionKey] += 30

  // 归一化到 0-100
  const total = Object.values(emotions).reduce((sum, val) => sum + val, 0)
  if (total > 0) {
    Object.keys(emotions).forEach(key => {
      emotions[key as keyof EmotionScore] = Math.round((emotions[key as keyof EmotionScore] / total) * 100)
    })
  }

  return emotions
}

function buildPrompt(request: GenerateRequest): string {
  const { mood, keywords, style = 'classic' } = request
  const keywordStr = keywords.join('、')
  
  const styleDesc = {
    classic: '五言或七言绝句，遵循平仄韵律',
    modern: '现代诗歌风格，自由表达',
    free: '自由体诗歌，注重意境'
  }

  return `请根据以下要求创作一首诗：
心情：${mood}
关键词：${keywordStr}
风格：${styleDesc[style]}

要求：
1. 诗句优美，意境深远
2. 自然融入关键词
3. 表达${mood}的情感
4. 字数控制在4-8行之内`
}

function generateMockPoem(request: GenerateRequest): string {
  const { mood, keywords } = request
  
  const templates = {
    '快乐': [
      `${keywords[0] || '春'}风拂面笑颜开，`,
      `${keywords[1] || '花'}开满园蝶自来。`,
      `${keywords[2] || '心'}中喜悦如泉涌，`,
      `人生得意须尽欢。`
    ],
    '悲伤': [
      `${keywords[0] || '秋'}雨绵绵泪满襟，`,
      `${keywords[1] || '离'}别之情最伤心。`,
      `${keywords[2] || '月'}明千里寄相思，`,
      `何日重逢慰此身。`
    ],
    '爱恋': [
      `${keywords[0] || '相'}思入骨为君痴，`,
      `${keywords[1] || '明'}月清风寄此情。`,
      `${keywords[2] || '心'}心念念不相忘，`,
      `但愿长相守，白首不分离。`
    ],
    '忧郁': [
      `${keywords[0] || '孤'}灯独守夜漫长，`,
      `${keywords[1] || '寂'}静空庭落叶黄。`,
      `${keywords[2] || '梦'}里不知身是客，`,
      `一晌贪欢枉断肠。`
    ]
  }

  return templates[mood as keyof typeof templates]?.join('\n') || 
    `${keywords[0] || '云'}淡风轻诗意浓，\n心随意转笔下生。\n人生百态皆入画，\n且把情思付瑶琴。`
}


