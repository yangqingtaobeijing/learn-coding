<template>
  <div class="min-h-screen pt-24 pb-16 px-4" style="background-color: #FFFBF5;">
    <div class="max-w-6xl mx-auto">
      <PageHeader
        icon="🖥️"
        title="计算机基础"
        subtitle="打好地基才能建高楼！操作系统、命令行、Git、网络、算法，每个程序员的必修课"
        color="#3B82F6"
        color2="#6366F1"
        :tags="['操作系统', '命令行Terminal', 'Git版本控制', '计算机网络', '数据结构与算法']"
      />

      <TabNav
        :tabs="tabs"
        :active="activeTab"
        activeColor="#3B82F6"
        @change="activeTab = $event"
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ResourceCard
          v-for="res in filteredResources"
          :key="res.id"
          :resource="res"
          borderColor="#3B82F6"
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
import { basicsResources } from '../data'

const activeTab = ref('os')

const tabs = [
  { id: 'os', name: '操作系统', icon: '🖥️' },
  { id: 'cli', name: '命令行', icon: '💻' },
  { id: 'git', name: 'Git版本控制', icon: '🔧' },
  { id: 'network', name: '计算机网络', icon: '🌐' },
  { id: 'dsa', name: '数据结构&算法', icon: '📊' },
]

const filteredResources = computed(() =>
  basicsResources.filter(r => r.tab === activeTab.value)
)
</script>
