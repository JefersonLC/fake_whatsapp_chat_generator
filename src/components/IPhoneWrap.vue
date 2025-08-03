<script setup lang="ts">
import PhoneBody from './phone/PhoneBody.vue'
import PhoneFooter from './phone/PhoneFooter.vue'
import PhoneHeader from './phone/PhoneHeader.vue'
import PhoneInfo from './phone/PhoneInfo.vue'
</script>

<template>
  <section class="py-12 flex items-center justify-center">
    <div
      class="relative w-[380px] rounded-4xl border-2 border-green-200 overflow-hidden flex flex-col bg-slate-900"
    >
      <div class="h-14 bg-slate-900" />
      <div class="flex-1 overflow-y-auto bg-[#0B1014] mx-3 flex flex-col justify-between">
        <PhoneInfo />
        <PhoneHeader />
        <PhoneBody />
        <PhoneFooter />
      </div>
      <div class="h-14 bg-slate-900" />
    </div>
  </section>
</template>

<style scoped>
section {
  background: url('@/assets/bg.jpg') no-repeat center center;
  background-size: cover;
  width: 100%;
  height: 100%;
}
</style>
