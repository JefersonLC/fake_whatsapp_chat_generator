<script setup lang="ts">
import { usePhoneStore } from '@/stores/phoneStore'
import RangeInput from '../inputs/RangeInput.vue'
import { storeToRefs } from 'pinia'

const { phone } = storeToRefs(usePhoneStore())
</script>

<template>
  <div class="w-[1000px] mx-auto">
    <RangeInput label="Battery percent:" v-model="phone.battery" :min="1" :max="100" icon="%" />
  </div>
</template>
