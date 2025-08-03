<script setup lang="ts">
defineProps<{
  name: string
  h: number
  placeholder: string
  modelValue: string
}>()

const emit = defineEmits(['update:modelValue'])

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <textarea
    :name="name"
    :id="name"
    :value="modelValue"
    @input="handleInput"
    class="outline-none border-[1px] border-slate-400 rounded text-sm px-2 py-1"
    :style="[{ height: h + 'px' }]"
    placeholder="Type your message here..."
  />
</template>
