<script setup lang="ts">
import RadioInput from '../inputs/RadioInput.vue'
import TextArea from '../inputs/TextArea.vue'
import { usePhoneStore } from '../../stores/phoneStore'
import { ref } from 'vue'
import { storeToRefs } from 'pinia'

interface Message {
  bubbles: string
  message: string
  timestamp: string
  status: string
}

const message = ref<Message>({
  bubbles: 'green',
  message: '',
  timestamp: '',
  status: 'sent',
})

const { phone } = storeToRefs(usePhoneStore())

function formatMessage(data: Message) {
  return {
    id: crypto.randomUUID(),
    text: data.message,
    status: data.status,
    sender: data.bubbles === 'green',
    time: data.timestamp,
  }
}

function onSubmit() {
  if (!message.value.message || !message.value.timestamp) return

  const formattedMessage = formatMessage(message.value)

  phone.value.messages.push(formattedMessage)
}
</script>

<template>
  <div class="w-[1000px] mx-auto">
    <form class="flex gap-8 text-sm text-slate-700" @submit.prevent="onSubmit">
      <div class="w-1/3">
        <p class="mb-3">Select what to insert:</p>
        <div class="flex flex-col [&>label]:flex gap-1 [&>label]:ml-1">
          <RadioInput
            name="bubbles"
            id="green"
            value="green"
            label="Green bubble"
            checked
            v-model="message.bubbles"
          />
          <RadioInput
            name="bubbles"
            id="grey"
            value="grey"
            label="Grey bubble"
            v-model="message.bubbles"
          />
        </div>
        <div class="mt-4 flex flex-col gap-4">
          <TextArea
            name="message"
            :h="150"
            placeholder="Type your message here..."
            v-model.trim="message.message"
          />
          <TextArea
            name="timestamp"
            :h="35"
            placeholder="Type message timestamp here..."
            v-model.trim="message.timestamp"
          />
        </div>
      </div>
      <div class="w-1/3">
        <p class="mb-3">Message status:</p>
        <div class="flex flex-col [&>label]:flex gap-1 [&>label]:ml-1">
          <RadioInput
            name="status"
            id="sent"
            value="sent"
            label="Sent"
            checked
            v-model="message.status"
          />
          <RadioInput
            name="status"
            id="delivered"
            value="delivered"
            label="Delivered"
            v-model="message.status"
          />
          <RadioInput name="status" id="read" value="read" label="Read" v-model="message.status" />
        </div>
      </div>

      <div class="w-1/3 text-center">
        <button
          type="submit"
          class="px-14 py-3 bg-blue-500 rounded font-bold text-white cursor-pointer hover:bg-blue-600 transition-colors duration-200"
        >
          Add to Conversation
        </button>
      </div>
    </form>
  </div>
</template>
