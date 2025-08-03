<script setup lang="ts">
defineProps<{
  name: string
  id: string
  value: string
  label: string
  checked?: boolean
  modelValue: string
}>()

const emit = defineEmits(['update:modelValue'])

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <label :for="id">
    <input type="radio" :name="name" :id="id" :value="value" @input="handleInput" :checked />
    <span class="ml-2">{{ label }}</span>
  </label>
</template>
