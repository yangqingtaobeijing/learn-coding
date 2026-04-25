<template>
  <div class="min-h-screen pt-24 pb-16 px-4" style="background-color: #FFFBF5;">
    <div class="max-w-6xl mx-auto">
      <PageHeader
        icon="🗄️"
        title="数据库 & 服务器"
        subtitle="数据的存储与管理！MySQL/PostgreSQL/Redis、Linux服务器、Docker容器化、云服务入门"
        color="#06B6D4"
        color2="#0891B2"
        :tags="['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Linux', 'Docker', 'AWS/阿里云']"
      />

      <TabNav
        :tabs="tabs"
        :active="activeTab"
        activeColor="#06B6D4"
        @change="activeTab = $event"
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ResourceCard
          v-for="res in filteredResources"
          :key="res.id"
          :resource="res"
          borderColor="#06B6D4"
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
import { infraResources } from '../data'

const activeTab = ref('rdb')

const tabs = [
  { id: 'rdb', name: '关系型数据库', icon: '🗄️' },
  { id: 'nosql', name: 'NoSQL', icon: '🍃' },
  { id: 'linux', name: 'Linux服务器', icon: '🐧' },
  { id: 'docker', name: 'Docker容器', icon: '🐳' },
  { id: 'cloud', name: '云服务', icon: '☁️' },
]

const filteredResources = computed(() =>
  infraResources.filter(r => r.tab === activeTab.value)
)
</script>
