<template>
  <div id="app" class="relative min-h-screen">
    <!-- 墨迹动画背景 -->
    <InkBackground />
    
    <!-- 导航栏 -->
    <nav class="relative z-10 bg-white/70 backdrop-blur-md shadow-md">
      <div class="container mx-auto px-6 py-4">
        <div class="flex items-center justify-between">
          <router-link to="/" class="flex items-center space-x-2">
            <h1 class="text-3xl font-bold text-poetry-primary">诗韵留墨</h1>
            <span class="text-sm text-ink-600">以诗寄情，以墨传心</span>
          </router-link>
          
          <div class="flex space-x-6">
            <router-link 
              to="/" 
              class="text-ink-700 hover:text-poetry-primary transition-colors font-medium"
              active-class="text-poetry-primary"
            >
              创作诗句
            </router-link>
            <router-link 
              to="/gallery" 
              class="text-ink-700 hover:text-poetry-primary transition-colors font-medium"
              active-class="text-poetry-primary"
            >
              留墨墙
            </router-link>
            <router-link 
              to="/analytics" 
              class="text-ink-700 hover:text-poetry-primary transition-colors font-medium"
              active-class="text-poetry-primary"
            >
              数据洞察
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- 主内容区域 -->
    <main class="relative z-10 container mx-auto px-6 py-8">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- 页脚 -->
    <footer class="relative z-10 mt-16 bg-ink-800/50 backdrop-blur-md text-white py-6">
      <div class="container mx-auto px-6 text-center">
        <p class="text-sm">
          © 2025 诗韵留墨 | 让每一份情绪都化作诗意
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import InkBackground from '@/components/InkBackground.vue'
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>


