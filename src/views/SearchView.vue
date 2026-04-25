<template>
  <div class="min-h-screen pt-20 pb-16 px-4" style="background-color: #FFFBF5;">
    <div class="max-w-4xl mx-auto">
      <!-- Search Header -->
      <div class="text-center mb-8 pt-8">
        <h1 class="text-3xl font-black text-gray-900 mb-2">🔍 搜索资源</h1>
        <p class="text-gray-500">在 {{ allResources.length }} 个精选资源中搜索</p>
      </div>

      <!-- Search Box -->
      <div class="flex items-center gap-3 mb-6">
        <div class="flex-1 flex items-center gap-3 bg-white rounded-2xl px-5 py-4 shadow-md border-2 border-transparent focus-within:border-orange-400 transition-all">
          <span class="text-xl text-gray-400">🔍</span>
          <input
            ref="searchInput"
            v-model="query"
            type="text"
            placeholder="搜索课程名、技术栈、关键词..."
            class="flex-1 outline-none bg-transparent text-gray-700 placeholder-gray-400 text-base"
          />
          <button v-if="query" @click="query = ''" class="text-gray-400 hover:text-gray-600 transition-colors">✕</button>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-2xl p-4 mb-6 shadow-sm border border-gray-100">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <!-- Category -->
          <div>
            <label class="text-xs font-semibold text-gray-500 mb-2 block">📂 方向</label>
            <select v-model="filterCategory" class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white outline-none focus:border-orange-400">
              <option value="">全部</option>
              <option value="basics">🖥️ 计算机基础</option>
              <option value="frontend">🎨 前端开发</option>
              <option value="backend">⚙️ 后端开发</option>
              <option value="mobile">📱 移动开发</option>
              <option value="infra">🗄️ 数据库&服务器</option>
              <option value="ai">🤖 AI/机器学习</option>
              <option value="opencourses">🎓 名校公开课</option>
            </select>
          </div>

          <!-- Difficulty -->
          <div>
            <label class="text-xs font-semibold text-gray-500 mb-2 block">📶 难度</label>
            <select v-model="filterDifficulty" class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white outline-none focus:border-orange-400">
              <option value="">全部</option>
              <option value="beginner">🌱 入门</option>
              <option value="intermediate">🌿 中级</option>
              <option value="advanced">🌳 高级</option>
            </select>
          </div>

          <!-- Free -->
          <div>
            <label class="text-xs font-semibold text-gray-500 mb-2 block">💰 费用</label>
            <select v-model="filterFree" class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white outline-none focus:border-orange-400">
              <option value="">全部</option>
              <option value="true">🆓 免费</option>
              <option value="false">💳 付费</option>
            </select>
          </div>

          <!-- Language -->
          <div>
            <label class="text-xs font-semibold text-gray-500 mb-2 block">🌍 语言</label>
            <select v-model="filterLang" class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white outline-none focus:border-orange-400">
              <option value="">全部</option>
              <option value="zh">🇨🇳 中文</option>
              <option value="en">🇺🇸 英文</option>
              <option value="both">🌏 双语</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Result Count -->
      <div class="flex items-center justify-between mb-4">
        <p class="text-sm text-gray-500">
          找到 <span class="font-bold text-orange-500 text-base">{{ filteredResults.length }}</span> 个资源
          <span v-if="query"> · 关键词 "<span class="text-gray-700">{{ query }}</span>"</span>
        </p>
        <button
          v-if="hasFilters"
          @click="clearFilters"
          class="text-sm text-gray-400 hover:text-red-500 transition-colors"
        >
          🗑️ 清除筛选
        </button>
      </div>

      <!-- Results -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4" v-if="filteredResults.length > 0">
        <a
          v-for="res in filteredResults"
          :key="res.id"
          :href="res.url"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-2xl p-4 card-hover border border-gray-100 group"
          :style="{ borderLeftColor: getCategoryColor(res.category), borderLeftWidth: '4px' }"
        >
          <div class="flex items-start gap-3 mb-2">
            <span class="text-2xl flex-shrink-0">{{ res.icon || '📚' }}</span>
            <div class="flex-1 min-w-0">
              <h3 class="font-semibold text-gray-800 text-sm leading-tight group-hover:text-orange-500 transition-colors mb-1">
                {{ res.title }}
              </h3>
              <span
                class="inline-block px-2 py-0.5 rounded-full text-xs font-medium"
                :style="{ backgroundColor: getCategoryBg(res.category), color: getCategoryColor(res.category) }"
              >
                {{ getCategoryName(res.category) }}
              </span>
            </div>
            <span class="text-gray-300 text-sm group-hover:text-orange-400 transition-colors flex-shrink-0">↗</span>
          </div>
          <p class="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-3">{{ res.desc }}</p>
          <div class="flex flex-wrap gap-1.5">
            <span class="px-2 py-0.5 rounded-full text-xs font-medium" :class="res.free ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'">
              {{ res.free ? '🆓 免费' : '💳 付费' }}
            </span>
            <span class="px-2 py-0.5 rounded-full text-xs bg-blue-50 text-blue-600">{{ difficultyLabel(res.difficulty) }}</span>
            <span class="px-2 py-0.5 rounded-full text-xs bg-purple-50 text-purple-600">{{ langLabel(res.lang) }}</span>
          </div>
        </a>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-20">
        <span class="text-6xl block mb-4">😅</span>
        <h3 class="text-xl font-bold text-gray-700 mb-2">没找到匹配的资源</h3>
        <p class="text-gray-400 text-sm">换个关键词试试，或者清除筛选条件？</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { allResources } from '../data'

const route = useRoute()
const query = ref('')
const filterCategory = ref('')
const filterDifficulty = ref('')
const filterFree = ref('')
const filterLang = ref('')
const searchInput = ref<HTMLInputElement>()

onMounted(() => {
  if (route.query.q) {
    query.value = route.query.q as string
  }
  searchInput.value?.focus()
})

watch(() => route.query.q, (val) => {
  if (val) query.value = val as string
})

const hasFilters = computed(() =>
  query.value || filterCategory.value || filterDifficulty.value || filterFree.value || filterLang.value
)

const clearFilters = () => {
  query.value = ''
  filterCategory.value = ''
  filterDifficulty.value = ''
  filterFree.value = ''
  filterLang.value = ''
}

const filteredResults = computed(() => {
  let results = allResources

  if (query.value.trim()) {
    const q = query.value.trim().toLowerCase()
    results = results.filter(r =>
      r.title.toLowerCase().includes(q) ||
      r.desc.toLowerCase().includes(q) ||
      r.tags.some(t => t.toLowerCase().includes(q))
    )
  }

  if (filterCategory.value) {
    results = results.filter(r => r.category === filterCategory.value)
  }

  if (filterDifficulty.value) {
    results = results.filter(r => r.difficulty === filterDifficulty.value)
  }

  if (filterFree.value !== '') {
    const isFree = filterFree.value === 'true'
    results = results.filter(r => r.free === isFree)
  }

  if (filterLang.value) {
    results = results.filter(r => r.lang === filterLang.value)
  }

  return results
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

const difficultyLabel = (d: string) => {
  const map: Record<string, string> = { beginner: '🌱 入门', intermediate: '🌿 中级', advanced: '🌳 高级' }
  return map[d] || d
}

const langLabel = (l: string) => {
  const map: Record<string, string> = { zh: '🇨🇳 中文', en: '🇺🇸 英文', both: '🌏 双语' }
  return map[l] || l
}
</script>
