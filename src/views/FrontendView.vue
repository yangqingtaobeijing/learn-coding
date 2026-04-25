<template>
  <div class="min-h-screen pt-24 pb-16 px-4" style="background-color: #FFFBF5;">
    <div class="max-w-6xl mx-auto">
      <PageHeader
        icon="🎨"
        title="前端开发"
        subtitle="从一个空白页面到惊艳网站！HTML/CSS/JS基础、Vue/React框架、工程化、性能优化"
        color="#F97316"
        color2="#F59E0B"
        :tags="['HTML/CSS/JavaScript', 'Vue 3', 'React', 'TypeScript', 'Vite工程化', '性能优化']"
      />

      <TabNav
        :tabs="tabs"
        :active="activeTab"
        activeColor="#F97316"
        @change="activeTab = $event"
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ResourceCard
          v-for="res in filteredResources"
          :key="res.id"
          :resource="res"
          borderColor="#F97316"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import TabNav from '../components/TabNav.vue'
import ResourceCard from '../components/ResourceCard.vue'
import { frontendResources } from '../data'

const activeTab = ref('beginner')

const tabs = [
  { id: 'beginner', name: '初级入门', icon: '🌱' },
  { id: 'intermediate', name: '框架进阶', icon: '🌿' },
  { id: 'engineering', name: '工程化', icon: '⚙️' },
  { id: 'advanced', name: '高级提升', icon: '🌳' },
]

const filteredResources = computed(() =>
  frontendResources.filter(r => r.tab === activeTab.value)
)
</script>
