<template>
  <div class="min-h-screen pt-24 pb-16 px-4" style="background-color: #FFFBF5;">
    <div class="max-w-6xl mx-auto">
      <PageHeader
        icon="⚙️"
        title="后端开发"
        subtitle="服务器端的世界！Python/Node.js/Java/Go，API设计，让你的应用跑起来！"
        color="#22C55E"
        color2="#10B981"
        :tags="['Python', 'Node.js', 'Java', 'Go', 'REST API', 'GraphQL']"
      />

      <TabNav
        :tabs="tabs"
        :active="activeTab"
        activeColor="#22C55E"
        @change="activeTab = $event"
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ResourceCard
          v-for="res in filteredResources"
          :key="res.id"
          :resource="res"
          borderColor="#22C55E"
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
import { backendResources } from '../data'

const activeTab = ref('python')

const tabs = [
  { id: 'python', name: 'Python', icon: '🐍' },
  { id: 'nodejs', name: 'Node.js', icon: '💚' },
  { id: 'java', name: 'Java', icon: '☕' },
  { id: 'go', name: 'Go', icon: '🐹' },
  { id: 'api', name: 'API设计', icon: '🔌' },
]

const filteredResources = computed(() =>
  backendResources.filter(r => r.tab === activeTab.value)
)
</script>
