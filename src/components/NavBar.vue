<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-orange-100 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6">
      <div class="flex items-center justify-between h-14">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-2 font-bold text-xl text-gray-800 hover:text-orange-500 transition-colors">
          <span class="text-2xl">🚀</span>
          <span class="hidden sm:block">学编程</span>
        </router-link>

        <!-- Desktop Nav -->
        <div class="hidden lg:flex items-center gap-1">
          <router-link
            v-for="item in navItems"
            :key="item.route"
            :to="item.route"
            class="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all"
            :class="{ 'bg-orange-50 text-orange-600 font-semibold': $route.path === item.route }"
          >
            <span>{{ item.icon }}</span>
            <span>{{ item.name }}</span>
          </router-link>
        </div>

        <!-- Search Button -->
        <router-link
          to="/search"
          class="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-xl text-sm font-semibold hover:bg-orange-600 transition-all shadow-sm hover:shadow-md"
        >
          <span>🔍</span>
          <span class="hidden sm:block">搜索资源</span>
        </router-link>
      </div>

      <!-- Mobile Nav -->
      <div class="lg:hidden overflow-x-auto pb-2">
        <div class="flex items-center gap-1 min-w-max">
          <router-link
            v-for="item in navItems"
            :key="item.route"
            :to="item.route"
            class="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-100 whitespace-nowrap transition-all"
            :class="{ 'bg-orange-50 text-orange-600 font-semibold': $route.path === item.route }"
          >
            <span>{{ item.icon }}</span>
            <span>{{ item.name }}</span>
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const navItems = [
  { name: '首页', icon: '🏠', route: '/' },
  { name: '计算机基础', icon: '🖥️', route: '/basics' },
  { name: '前端开发', icon: '🎨', route: '/frontend' },
  { name: '后端开发', icon: '⚙️', route: '/backend' },
  { name: '移动开发', icon: '📱', route: '/mobile' },
  { name: '数据库&服务器', icon: '🗄️', route: '/infra' },
  { name: 'AI机器学习', icon: '🤖', route: '/ai' },
  { name: '名校公开课', icon: '🎓', route: '/opencourses' },
]
</script>
