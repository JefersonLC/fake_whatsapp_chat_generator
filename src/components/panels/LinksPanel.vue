<script setup lang="ts">
import LoadingScreen from '../LoadingScreen.vue'
import { useHashStore } from '@/stores/hashStore'
import { defineAsyncComponent, computed } from 'vue'

const panels = [
  {
    hash: '#panel1',
    component: defineAsyncComponent({
      loader: () => import('./SettingsPanel.vue'),
      loadingComponent: LoadingScreen,
    }),
  },
  {
    hash: '#panel2',
    component: defineAsyncComponent({
      loader: () => import('./BatteryPanel.vue'),
      loadingComponent: LoadingScreen,
    }),
  },
  {
    hash: '#panel3',
    component: defineAsyncComponent({
      loader: () => import('./ConnectionPanel.vue'),
      loadingComponent: LoadingScreen,
    }),
  },
  {
    hash: '#panel4',
    component: defineAsyncComponent({
      loader: () => import('./MessagesPanel.vue'),
      loadingComponent: LoadingScreen,
    }),
  },
]

const hashStore = useHashStore()
const { currentPanel } = hashStore

const activePanel = computed(() => panels.find((panel) => currentPanel(panel.hash)))
</script>

<template>
  <section class="bg-slate-100 py-12">
    <component :is="activePanel.component" v-if="activePanel" />
  </section>
</template>
