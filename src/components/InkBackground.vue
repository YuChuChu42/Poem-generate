<template>
  <canvas 
    ref="canvasRef" 
    class="fixed inset-0 w-full h-full pointer-events-none z-0"
    :width="width"
    :height="height"
  />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  decay: number
}

const canvasRef = ref<HTMLCanvasElement | null>(null)
const width = ref(window.innerWidth)
const height = ref(window.innerHeight)
const particles = ref<Particle[]>([])
let animationId: number | null = null
let ctx: CanvasRenderingContext2D | null = null

// 创建墨滴粒子
function createInkDrop(x: number, y: number) {
  const particleCount = 30
  for (let i = 0; i < particleCount; i++) {
    const angle = (Math.PI * 2 * i) / particleCount
    const velocity = Math.random() * 2 + 1
    particles.value.push({
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      radius: Math.random() * 3 + 1,
      alpha: Math.random() * 0.5 + 0.3,
      decay: Math.random() * 0.02 + 0.01
    })
  }
}

// 更新粒子
function updateParticles() {
  particles.value = particles.value.filter(particle => {
    particle.x += particle.vx
    particle.y += particle.vy
    particle.vy += 0.1 // 重力效果
    particle.alpha -= particle.decay
    return particle.alpha > 0
  })
}

// 绘制粒子
function drawParticles() {
  if (!ctx) return

  ctx.clearRect(0, 0, width.value, height.value)
  
  particles.value.forEach(particle => {
    if (!ctx) return
    
    ctx.beginPath()
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(139, 69, 19, ${particle.alpha})`
    ctx.fill()
    
    // 添加渐变效果
    const gradient = ctx.createRadialGradient(
      particle.x, particle.y, 0,
      particle.x, particle.y, particle.radius
    )
    gradient.addColorStop(0, `rgba(139, 69, 19, ${particle.alpha})`)
    gradient.addColorStop(1, `rgba(139, 69, 19, 0)`)
    ctx.fillStyle = gradient
    ctx.fill()
  })
}

// 动画循环
function animate() {
  updateParticles()
  drawParticles()
  animationId = requestAnimationFrame(animate)
}

// 随机生成墨滴
function generateRandomInkDrop() {
  const x = Math.random() * width.value
  const y = Math.random() * height.value * 0.6 // 上半部分
  createInkDrop(x, y)
}

// 窗口大小调整
function handleResize() {
  width.value = window.innerWidth
  height.value = window.innerHeight
  if (canvasRef.value) {
    canvasRef.value.width = width.value
    canvasRef.value.height = height.value
  }
}

let intervalId: number | null = null

onMounted(() => {
  if (canvasRef.value) {
    ctx = canvasRef.value.getContext('2d')
    canvasRef.value.width = width.value
    canvasRef.value.height = height.value
  }

  // 开始动画
  animate()

  // 定期生成墨滴
  intervalId = window.setInterval(() => {
    generateRandomInkDrop()
  }, 3000)

  // 监听窗口大小变化
  window.addEventListener('resize', handleResize)

  // 初始生成几个墨滴
  for (let i = 0; i < 3; i++) {
    setTimeout(() => generateRandomInkDrop(), i * 1000)
  }
})

onUnmounted(() => {
  if (animationId !== null) {
    cancelAnimationFrame(animationId)
  }
  if (intervalId !== null) {
    clearInterval(intervalId)
  }
  window.removeEventListener('resize', handleResize)
})
</script>


