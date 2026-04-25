<template>
  <div class="min-h-screen pt-24 pb-16 px-4" style="background-color: #FFFBF5;">
    <div class="max-w-6xl mx-auto">
      <PageHeader
        icon="🤖"
        title="AI & 机器学习"
        subtitle="站在最前沿！数据科学、机器学习、深度学习、大模型应用，还有关键的数学基础"
        color="#EC4899"
        color2="#DB2777"
        :tags="['Python数据科学', '机器学习', '深度学习', '大模型LLM', '数学基础']"
      />

      <TabNav
        :tabs="tabs"
        :active="activeTab"
        activeColor="#EC4899"
        @change="activeTab = $event"
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ResourceCard
          v-for="res in filteredResources"
          :key="res.id"
          :resource="res"
          borderColor="#EC4899"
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
import { aiResources } from '../data'

const activeTab = ref('datascience')

const tabs = [
  { id: 'datascience', name: 'Python数据科学', icon: '📊' },
  { id: 'ml', name: '机器学习', icon: '🤖' },
  { id: 'dl', name: '深度学习', icon: '🧠' },
  { id: 'llm', name: '大模型应用', icon: '🔗' },
  { id: 'math', name: '数学基础', icon: '📐' },
]

const filteredResources = computed(() =>
  aiResources.filter(r => r.tab === activeTab.value)
)
</script>
