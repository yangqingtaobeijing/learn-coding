<template>
  <div class="min-h-screen" style="background-color: #FFFBF5;">
    <NavBar />
    <main>
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-gray-100 py-8 px-4 mt-8">
      <div class="max-w-6xl mx-auto text-center">
        <div class="text-2xl mb-3">🚀</div>
        <p class="text-gray-600 font-semibold mb-1">从 0 到 1 学编程</p>
        <p class="text-gray-400 text-sm mb-4">精选全球优质编程学习资源，助你开启编程之旅</p>
        <div class="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400">
          <router-link to="/" class="hover:text-orange-500 transition-colors">🏠 首页</router-link>
          <router-link to="/basics" class="hover:text-orange-500 transition-colors">🖥️ 计算机基础</router-link>
          <router-link to="/frontend" class="hover:text-orange-500 transition-colors">🎨 前端</router-link>
          <router-link to="/backend" class="hover:text-orange-500 transition-colors">⚙️ 后端</router-link>
          <router-link to="/ai" class="hover:text-orange-500 transition-colors">🤖 AI</router-link>
          <router-link to="/opencourses" class="hover:text-orange-500 transition-colors">🎓 公开课</router-link>
          <router-link to="/search" class="hover:text-orange-500 transition-colors">🔍 搜索</router-link>
        </div>
        <p class="text-gray-300 text-xs mt-6">Made with ❤️ and Vue 3 · 资源链接仅供学习参考</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import NavBar from './components/NavBar.vue'
</script>
