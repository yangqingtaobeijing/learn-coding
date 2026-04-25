<template>
  <div class="flex flex-wrap gap-2 mb-6">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      @click="$emit('change', tab.id)"
      class="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all"
      :class="active === tab.id
        ? 'text-white shadow-md'
        : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'"
      :style="active === tab.id ? { backgroundColor: activeColor } : {}"
    >
      <span>{{ tab.icon }}</span>
      <span>{{ tab.name }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  tabs: { id: string; name: string; icon: string }[]
  active: string
  activeColor?: string
}>()

defineEmits<{
  (e: 'change', id: string): void
}>()
</script>
