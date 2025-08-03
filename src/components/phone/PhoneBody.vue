<script setup lang="ts">
import { usePhoneStore } from '@/stores/phoneStore'
import { storeToRefs } from 'pinia'
import { defineAsyncComponent } from 'vue'
import TrashIcon from '../icons/TrashIcon.vue'

const ReadIcon = defineAsyncComponent(() => import('../icons/ReadIcon.vue'))
const SentIcon = defineAsyncComponent(() => import('../icons/SentIcon.vue'))

const { phone } = storeToRefs(usePhoneStore())
const { deleteMessage } = usePhoneStore()
</script>

<template>
  <main class="flex flex-col gap-2 mx-2 my-3 min-h-[560px] text-white">
    <p
      v-for="message in phone.messages"
      :key="message.id"
      class="relative flex flex-col rounded-lg px-2 py-0.5 box-content break-words text-sm min-w-[120px] max-w-[80%]"
      :class="{
        'self-start bg-[#1F272A]': !message.sender,
        'self-end bg-[#134D37]': message.sender,
      }"
    >
      <button
        @click="deleteMessage(message.id)"
        id="delete-button"
        class="absolute top-0 left-0 w-full py-[1px] justify-center bg-green-400 rounded-t-lg"
      >
        <TrashIcon />
      </button>
      {{ message.text }}
      <span class="flex items-center text-[#8D9598] text-[10px] ml-auto">
        {{ message.time }}
        <span
          v-if="message.sender"
          class="ml-1"
          :class="{ 'text-[#53bdeb]': message.status == 'read' }"
        >
          <component
            :is="message.status == 'read' || message.status == 'delivered' ? ReadIcon : SentIcon"
          />
        </span>
      </span>
    </p>
  </main>
</template>

<style scoped>
#delete-button {
  display: none;
}

p:hover #delete-button {
  display: flex;
}

p:hover #delete-button:hover {
  background-color: #f0ad4e;
  transition: background-color 0.3s ease;
}

p:hover #delete-button:hover {
  cursor: pointer;
}
</style>
