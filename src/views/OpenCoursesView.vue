<template>
  <div class="min-h-screen pt-24 pb-16 px-4" style="background-color: #FFFBF5;">
    <div class="max-w-6xl mx-auto">
      <PageHeader
        icon="🎓"
        title="名校公开课"
        subtitle="哈佛、MIT、Stanford、吴恩达...全球最顶尖的CS公开课，大部分完全免费！"
        color="#EAB308"
        color2="#F59E0B"
        :tags="['哈佛CS50', 'MIT缺失学期', 'Stanford CS231n', '吴恩达AI课', 'freeCodeCamp', 'Fast.ai']"
      />

      <!-- Filter Bar -->
      <div class="flex flex-wrap gap-3 mb-6">
        <button
          v-for="f in filters"
          :key="f.id"
          @click="activeFilter = f.id"
          class="px-4 py-2 rounded-xl text-sm font-medium transition-all"
          :class="activeFilter === f.id
            ? 'bg-yellow-500 text-white shadow-md'
            : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'"
        >
          {{ f.label }}
        </button>
      </div>

      <!-- Course Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <a
          v-for="course in filteredCourses"
          :key="course.id"
          :href="course.url"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-2xl overflow-hidden card-hover border border-gray-100 group"
        >
          <!-- Top color bar -->
          <div class="h-2" :style="{ backgroundColor: getDifficultyColor(course.difficulty) }"></div>

          <div class="p-5">
            <!-- School badge -->
            <div class="flex items-start justify-between mb-3">
              <span class="inline-flex items-center px-3 py-1 bg-yellow-50 text-yellow-700 text-xs font-semibold rounded-full border border-yellow-200">
                🏛️ {{ course.school }}
              </span>
              <span
                class="px-2 py-1 rounded-full text-xs font-semibold"
                :class="course.free ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'"
              >
                {{ course.free ? '🆓 免费' : '💳 付费' }}
              </span>
            </div>

            <div class="flex items-start gap-3 mb-3">
              <span class="text-3xl flex-shrink-0">{{ course.icon }}</span>
              <div class="flex-1 min-w-0">
                <h3 class="font-bold text-gray-800 text-sm leading-snug mb-1 group-hover:text-yellow-600 transition-colors">
                  {{ course.title }}
                </h3>
                <p class="text-gray-500 text-xs leading-relaxed line-clamp-2">{{ course.desc }}</p>
              </div>
            </div>

            <!-- Tags & Meta -->
            <div class="flex flex-wrap items-center gap-1.5">
              <span
                class="px-2 py-0.5 rounded-full text-xs font-medium"
                :style="{ backgroundColor: getDifficultyBg(course.difficulty), color: getDifficultyColor(course.difficulty) }"
              >
                {{ difficultyLabel(course.difficulty) }}
              </span>
              <span class="px-2 py-0.5 rounded-full text-xs bg-blue-50 text-blue-600">
                {{ course.lang === 'zh' ? '🇨🇳 中文' : course.lang === 'both' ? '🌏 双语' : '🇺🇸 英文' }}
              </span>
            </div>
          </div>
        </a>
      </div>

      <!-- Empty state -->
      <div v-if="filteredCourses.length === 0" class="text-center py-16 text-gray-400">
        <span class="text-5xl block mb-4">🔍</span>
        <p>没有找到匹配的课程</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import { opencoursesResources } from '../data'

const activeFilter = ref('all')

const filters = [
  { id: 'all', label: '全部课程' },
  { id: 'free', label: '🆓 仅免费' },
  { id: 'beginner', label: '🌱 入门级' },
  { id: 'intermediate', label: '🌿 中级' },
  { id: 'advanced', label: '🌳 高级' },
  { id: 'zh', label: '🇨🇳 中文' },
]

const filteredCourses = computed(() => {
  if (activeFilter.value === 'all') return opencoursesResources
  if (activeFilter.value === 'free') return opencoursesResources.filter(r => r.free)
  if (activeFilter.value === 'zh') return opencoursesResources.filter(r => r.lang === 'zh' || r.lang === 'both')
  return opencoursesResources.filter(r => r.difficulty === activeFilter.value)
})

const difficultyLabel = (d: string) => {
  const map: Record<string, string> = {
    beginner: '🌱 入门',
    intermediate: '🌿 中级',
    advanced: '🌳 高级'
  }
  return map[d] || d
}

const getDifficultyColor = (d: string) => {
  const map: Record<string, string> = {
    beginner: '#22C55E',
    intermediate: '#F97316',
    advanced: '#EF4444'
  }
  return map[d] || '#999'
}

const getDifficultyBg = (d: string) => {
  const map: Record<string, string> = {
    beginner: '#F0FDF4',
    intermediate: '#FFF7ED',
    advanced: '#FEF2F2'
  }
  return map[d] || '#f5f5f5'
}
</script>
