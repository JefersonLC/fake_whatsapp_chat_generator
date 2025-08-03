<script setup lang="ts">
import TextInput from '../inputs/TextInput.vue'
import { usePhoneStore } from '@/stores/phoneStore'
import { storeToRefs } from 'pinia'

const { phone } = storeToRefs(usePhoneStore())
</script>

<template>
  <div class="w-[1000px] mx-auto">
    <form class="flex gap-6">
      <div class="w-1/3">
        <TextInput label="Name" placeholder="Jhon Doe" v-model="phone.contact.name" />
        <TextInput label="Status" placeholder="online" v-model="phone.contact.status" />
      </div>
      <div class="w-1/3">
        <TextInput label="Operator" placeholder="Claro" v-model="phone.operator" />
        <TextInput label="Phone Clock" placeholder="9:30 AM" v-model="phone.hour" />
      </div>
      <div class="w-1/3">
        <TextInput label="'Message'" placeholder="Message" v-model="phone.footer.message" />
      </div>
    </form>
  </div>
</template>
