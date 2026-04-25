<template>
  <div
    class="relative overflow-hidden rounded-3xl p-8 mb-8 text-white"
    :style="{ background: `linear-gradient(135deg, ${color} 0%, ${color2} 100%)` }"
  >
    <!-- decorative circles -->
    <div class="absolute top-0 right-0 w-48 h-48 rounded-full opacity-20" :style="{ backgroundColor: color2, transform: 'translate(30%, -30%)' }"></div>
    <div class="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10" :style="{ backgroundColor: color, transform: 'translate(-30%, 30%)' }"></div>

    <div class="relative z-10">
      <div class="flex items-center gap-3 mb-3">
        <span class="text-4xl">{{ icon }}</span>
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold">{{ title }}</h1>
          <p class="text-white/80 text-sm mt-1">{{ subtitle }}</p>
        </div>
      </div>
      <div class="flex flex-wrap gap-2 mt-4">
        <span
          v-for="tag in tags"
          :key="tag"
          class="px-3 py-1 bg-white/20 rounded-full text-xs font-medium backdrop-blur-sm"
        >{{ tag }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  title: string
  subtitle: string
  color: string
  color2: string
  tags: string[]
}>()
</script>
