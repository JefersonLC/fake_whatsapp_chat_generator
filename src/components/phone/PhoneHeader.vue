<script setup lang="ts">
import { usePhoneStore } from '@/stores/phoneStore'
import PhoneIcon from '../icons/PhoneIcon.vue'
import VerticalDotsIcon from '../icons/VerticalDotsIcon.vue'
import VideoIcon from '../icons/VideoIcon.vue'
import { storeToRefs } from 'pinia'

const { phone } = storeToRefs(usePhoneStore())
</script>

<template>
  <header class="flex items-center gap-2 px-4 py-2 bg-[#0B1014] text-white">
    <div class="w-8 h-8 bg-gray-200 rounded-full"></div>
    <div>
      <div class="font-semibold leading-tight text-sm">{{ phone.contact.name }}</div>
      <div class="text-xs text-green-100">{{ phone.contact.status }}</div>
    </div>
    <nav class="ml-auto flex gap-1">
      <span><VideoIcon /></span>
      <span><PhoneIcon /></span>
      <span><VerticalDotsIcon /></span>
    </nav>
  </header>
</template>
