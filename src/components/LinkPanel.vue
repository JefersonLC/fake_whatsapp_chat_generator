<script setup lang="ts">
import { useHashStore } from '@/stores/hashStore'

defineProps<{
  panel: string
  to: string
}>()

const hashStore = useHashStore()
const { currentPanel } = hashStore
</script>

<template>
  <li class="mx-2 relative" :class="{ 'show-arrow': currentPanel(to) }">
    <a :href="to" class="inline-block p-4 hover:text-slate-500">{{ panel }}</a>
  </li>
</template>

<style scoped>
.show-arrow::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: -12px;
  width: 0;
  height: 0;
  border-left: 12px solid transparent;
  border-right: 12px solid transparent;
  border-top: 12px solid oklch(69.6% 0.17 162.48);
}
</style>
