<template>
  <div class="min-h-screen" style="background-color: #FFFBF5;">
    <!-- Hero Section -->
    <section class="relative overflow-hidden pt-24 pb-16 px-4">
      <!-- Background decoration -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-16 right-10 text-8xl opacity-5 rotate-12">💻</div>
        <div class="absolute top-32 left-8 text-6xl opacity-5 -rotate-12">🚀</div>
        <div class="absolute bottom-8 right-20 text-7xl opacity-5 rotate-6">🤖</div>
      </div>

      <div class="max-w-4xl mx-auto text-center relative z-10">
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-6 animate-bounce">
          <span>✨</span> 最全编程学习资源导航，完全免费！
        </div>

        <h1 class="text-4xl sm:text-6xl font-black text-gray-900 mb-4 leading-tight">
          从 <span style="color: #FF9F1C;">0</span> 到 <span style="color: #2EC4B6;">1</span>
          <br />学编程 🚀
        </h1>
        <p class="text-lg sm:text-xl text-gray-500 mb-8 leading-relaxed">
          精选全球顶尖编程学习资源 · 计算机基础 · 前端/后端 · 移动开发 · AI机器学习<br/>
          <span class="text-orange-500 font-semibold">无论你是零基础还是进阶学习，这里都有你要的！</span>
        </p>

        <!-- Search Box -->
        <div class="flex items-center gap-3 max-w-xl mx-auto mb-8">
          <div class="flex-1 flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-lg border-2 border-transparent focus-within:border-orange-400 transition-all">
            <span class="text-xl text-gray-400">🔍</span>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="搜索课程、书籍、工具..."
              class="flex-1 outline-none bg-transparent text-gray-700 placeholder-gray-400 text-base"
              @keydown.enter="goSearch"
            />
          </div>
          <button
            @click="goSearch"
            class="px-6 py-3 bg-orange-500 text-white rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl"
          >
            搜索
          </button>
        </div>

        <!-- Quick Stats -->
        <div class="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
          <div class="flex items-center gap-1">
            <span class="text-orange-500 font-bold text-xl">7</span>
            <span>个学习方向</span>
          </div>
          <div class="h-4 w-px bg-gray-300"></div>
          <div class="flex items-center gap-1">
            <span class="text-teal-500 font-bold text-xl">{{ allResources.length }}</span>
            <span>个精选资源</span>
          </div>
          <div class="h-4 w-px bg-gray-300"></div>
          <div class="flex items-center gap-1">
            <span style="color: #E71D36;" class="font-bold text-xl">{{ freeCount }}</span>
            <span>个免费课程</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Direction Cards -->
    <section class="max-w-6xl mx-auto px-4 pb-20">
      <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">
        📚 选择你的学习方向
      </h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <router-link
          v-for="dir in directions"
          :key="dir.id"
          :to="dir.route"
          class="group relative bg-white rounded-2xl p-5 border-2 border-transparent card-hover cursor-pointer overflow-hidden"
          :style="{ borderTopColor: dir.color, borderTopWidth: '4px' }"
        >
          <!-- Bg glow on hover -->
          <div
            class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"
            :style="{ backgroundColor: dir.bgColor }"
          ></div>

          <div class="relative z-10">
            <div
              class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
              :style="{ backgroundColor: dir.bgColor }"
            >
              {{ dir.icon }}
            </div>
            <h3 class="font-bold text-gray-800 text-base mb-1 group-hover:text-gray-900">{{ dir.name }}</h3>
            <p class="text-gray-500 text-xs leading-relaxed line-clamp-2">{{ dir.desc }}</p>

            <div class="flex items-center justify-between mt-3">
              <span class="text-xs text-gray-400">{{ getCount(dir.id) }} 个资源</span>
              <span class="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        </router-link>
      </div>

      <!-- Popular Resources -->
      <div class="mt-16">
        <h2 class="text-2xl font-bold text-gray-800 mb-2 text-center">
          🔥 最受欢迎的资源
        </h2>
        <p class="text-gray-500 text-center mb-8 text-sm">精选必学资源，每个都是宝藏</p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <a
            v-for="res in featuredResources"
            :key="res.id"
            :href="res.url"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-white rounded-2xl p-5 card-hover border border-gray-100 group flex items-start gap-4"
          >
            <div
              class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              :style="{ backgroundColor: getCategoryBg(res.category) }"
            >
              {{ res.icon || '📚' }}
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="font-semibold text-gray-800 text-sm mb-1 group-hover:text-orange-500 transition-colors line-clamp-1">
                {{ res.title }}
              </h3>
              <p class="text-gray-500 text-xs line-clamp-2 leading-relaxed">{{ res.desc }}</p>
              <div class="flex items-center gap-2 mt-2">
                <span
                  class="px-2 py-0.5 rounded-full text-xs font-medium"
                  :style="{ backgroundColor: getCategoryBg(res.category), color: getCategoryColor(res.category) }"
                >
                  {{ getCategoryName(res.category) }}
                </span>
                <span class="text-xs text-green-600" v-if="res.free">🆓 免费</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { allResources, directions } from '../data'

const router = useRouter()
const searchQuery = ref('')

const freeCount = computed(() => allResources.filter(r => r.free).length)

const getCount = (id: string) => allResources.filter(r => r.category === id).length

const goSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ path: '/search', query: { q: searchQuery.value.trim() } })
  } else {
    router.push('/search')
  }
}

const featuredResources = computed(() => {
  const featured = [
    'basics-09', // CS50
    'basics-04', // Missing Semester
    'fe-01',     // MDN
    'fe-02',     // freeCodeCamp
    'be-01',     // Python docs
    'ai-04',     // 吴恩达ML
  ]
  return featured.map(id => allResources.find(r => r.id === id)).filter(Boolean) as typeof allResources
})

const categoryMap: Record<string, { color: string; bg: string; name: string }> = {
  basics: { color: '#3B82F6', bg: '#EFF6FF', name: '🖥️ 计算机基础' },
  frontend: { color: '#F97316', bg: '#FFF7ED', name: '🎨 前端开发' },
  backend: { color: '#22C55E', bg: '#F0FDF4', name: '⚙️ 后端开发' },
  mobile: { color: '#A855F7', bg: '#FAF5FF', name: '📱 移动开发' },
  infra: { color: '#06B6D4', bg: '#ECFEFF', name: '🗄️ 数据库' },
  ai: { color: '#EC4899', bg: '#FDF2F8', name: '🤖 AI/ML' },
  opencourses: { color: '#EAB308', bg: '#FEFCE8', name: '🎓 公开课' },
}

const getCategoryColor = (cat: string) => categoryMap[cat]?.color || '#999'
const getCategoryBg = (cat: string) => categoryMap[cat]?.bg || '#f5f5f5'
const getCategoryName = (cat: string) => categoryMap[cat]?.name || cat
</script>
