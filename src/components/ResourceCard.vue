<template>
  <a
    :href="resource.url"
    target="_blank"
    rel="noopener noreferrer"
    class="block bg-white rounded-2xl p-4 card-hover border border-gray-100 group"
    :style="{ borderLeftColor: borderColor, borderLeftWidth: '4px' }"
  >
    <!-- Header -->
    <div class="flex items-start justify-between gap-2 mb-2">
      <div class="flex items-center gap-2 flex-1 min-w-0">
        <span class="text-xl flex-shrink-0">{{ resource.icon || defaultIcon }}</span>
        <h3 class="font-semibold text-gray-800 text-sm leading-tight line-clamp-2 group-hover:text-orange-500 transition-colors">
          {{ resource.title }}
        </h3>
      </div>
      <span class="text-gray-300 text-sm flex-shrink-0 group-hover:text-orange-400 transition-colors">↗</span>
    </div>

    <!-- Desc -->
    <p class="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-3">{{ resource.desc }}</p>

    <!-- Badges -->
    <div class="flex flex-wrap items-center gap-1.5">
      <!-- Free/Paid -->
      <span
        class="px-2 py-0.5 rounded-full text-xs font-semibold"
        :class="resource.free ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'"
      >
        {{ resource.free ? '🆓 免费' : '💳 付费' }}
      </span>

      <!-- Difficulty -->
      <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-600">
        {{ difficultyLabel }}
      </span>

      <!-- Language -->
      <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-600">
        {{ langLabel }}
      </span>

      <!-- Type -->
      <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-orange-50 text-orange-600">
        {{ typeLabel }}
      </span>
    </div>
  </a>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Resource } from '../types'

const props = defineProps<{
  resource: Resource
  borderColor?: string
}>()

const defaultIcon = computed(() => {
  const iconMap: Record<string, string> = {
    course: '🎬',
    book: '📚',
    docs: '📋',
    video: '🎥',
    tool: '🔧',
    practice: '💪'
  }
  return iconMap[props.resource.type] || '🔗'
})

const difficultyLabel = computed(() => {
  const map: Record<string, string> = {
    beginner: '🌱 入门',
    intermediate: '🌿 中级',
    advanced: '🌳 高级'
  }
  return map[props.resource.difficulty]
})

const langLabel = computed(() => {
  const map: Record<string, string> = {
    zh: '🇨🇳 中文',
    en: '🇺🇸 英文',
    both: '🌏 双语'
  }
  return map[props.resource.lang]
})

const typeLabel = computed(() => {
  const map: Record<string, string> = {
    course: '🎬 课程',
    book: '📚 书籍',
    docs: '📋 文档',
    video: '🎥 视频',
    tool: '🔧 工具',
    practice: '💪 练习'
  }
  return map[props.resource.type]
})
</script>
