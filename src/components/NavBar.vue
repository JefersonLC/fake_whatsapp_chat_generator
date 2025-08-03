<script setup lang="ts">
import LinkPanel from './LinkPanel.vue'
</script>

<template>
  <div class="bg-emerald-500 font-light">
    <nav class="w-[1000px] mx-auto">
      <ul class="flex justify-between text-slate-700">
        <LinkPanel panel="PHONE SETTINGS" to="#panel1" />
        <LinkPanel panel="BATTERY OPTIONS" to="#panel2" />
        <LinkPanel panel="CONNECTION" to="#panel3" />
        <LinkPanel panel="MESSAGES" to="#panel4" />
      </ul>
    </nav>
  </div>
</template>
