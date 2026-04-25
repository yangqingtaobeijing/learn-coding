<template>
  <div class="min-h-screen pt-24 pb-16 px-4" style="background-color: #FFFBF5;">
    <div class="max-w-6xl mx-auto">
      <PageHeader
        icon="📱"
        title="移动开发"
        subtitle="做一个自己的App！Android、iOS原生开发，或者Flutter一套代码跑全平台"
        color="#A855F7"
        color2="#8B5CF6"
        :tags="['Android', 'Kotlin', 'iOS', 'Swift', 'SwiftUI', 'Flutter', 'React Native']"
      />

      <TabNav
        :tabs="tabs"
        :active="activeTab"
        activeColor="#A855F7"
        @change="activeTab = $event"
      />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ResourceCard
          v-for="res in filteredResources"
          :key="res.id"
          :resource="res"
          borderColor="#A855F7"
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
import { mobileResources } from '../data'

const activeTab = ref('android')

const tabs = [
  { id: 'android', name: 'Android', icon: '🤖' },
  { id: 'ios', name: 'iOS', icon: '🍎' },
  { id: 'crossplatform', name: '跨平台', icon: '🦋' },
]

const filteredResources = computed(() =>
  mobileResources.filter(r => r.tab === activeTab.value)
)
</script>
