<script setup lang="ts">
import { usePhoneStore } from '@/stores/phoneStore'
import { storeToRefs } from 'pinia'

const { phone } = storeToRefs(usePhoneStore())
</script>

<template>
  <div class="flex text-[11px] my-1 px-3 text-white">
    <div>
      <span class="mr-1">{{ phone.operator }}</span>
      <span>{{ phone.hour }}</span>
    </div>
    <div class="flex items-center ml-auto gap-2">
      <span
        class="relative flex items-end gap-[1px] [&>span]:w-[3px] [&>span]:bg-gray-500"
        style="height: 12px"
      >
        <span :class="[phone.signal.level >= 1 && '!bg-white']" style="height: 3px" />
        <span :class="[phone.signal.level >= 2 && '!bg-white']" style="height: 6px" />
        <span :class="[phone.signal.level >= 3 && '!bg-white']" style="height: 9px" />
        <span :class="[phone.signal.level >= 4 && '!bg-white ']" style="height: 12px" />
      </span>
      <span
        class="inline-block relative border-[1px] border-white rounded-sm overflow-hidden"
        style="width: 22px; height: 10px"
      >
        <span
          class="block h-full"
          :style="[{ width: phone.battery + '%' }]"
          :class="{
            'bg-white': phone.battery > 20,
            'bg-yellow-500': phone.battery <= 20 && phone.battery > 10,
            'bg-red-500': phone.battery <= 10,
          }"
        />
      </span>
    </div>
  </div>
</template>
