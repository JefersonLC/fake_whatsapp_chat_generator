<script setup lang="ts">
import { usePhoneStore } from '@/stores/phoneStore'
import RangeInput from '../inputs/RangeInput.vue'
import { storeToRefs } from 'pinia'

const { phone } = storeToRefs(usePhoneStore())
</script>

<template>
  <div class="w-[1000px] mx-auto">
    <RangeInput label="Signal:" v-model="phone.signal.level" :min="0" :max="4" />
  </div>
</template>
