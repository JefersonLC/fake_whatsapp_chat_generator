<script setup lang="ts">
import CameraIcon from '../icons/CameraIcon.vue'
import MicrophoneIcon from '../icons/MicrophoneIcon.vue'
import PaperClipIcon from '../icons/PaperClipIcon.vue'
import StickersIcon from '../icons/StickersIcon.vue'
import { usePhoneStore } from '@/stores/phoneStore'
import { storeToRefs } from 'pinia'

const { phone } = storeToRefs(usePhoneStore())
</script>

<template>
  <footer class="h-12 flex mb-2 gap-2 px-1">
    <div
      class="flex items-center w-full h-full rounded-full bg-[#1F272A] text-[#8D9598] px-2 gap-2"
    >
      <span><StickersIcon /></span>
      <input :placeholder="phone.footer.message" disabled class="w-full" />
      <span><PaperClipIcon /></span>
      <span><CameraIcon /></span>
    </div>
    <div class="min-h-full min-w-12 rounded-full bg-[#2EB767] flex items-center justify-center">
      <span><MicrophoneIcon /></span>
    </div>
  </footer>
</template>
