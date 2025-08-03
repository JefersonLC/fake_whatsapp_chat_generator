<script setup lang="ts">
defineProps<{
  label: string
  type?: string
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
  <label class="mb-5 flex flex-col text-sm">
    <span class="ml-1 text-slate-700">{{ label }}</span>
    <input
      type="text"
      :placeholder="placeholder"
      :value="modelValue"
      @input="handleInput"
      class="p-2 border-[1px] rounded-sm border-slate-400 mt-1 bg-slate-50 focus:outline-none focus:border-slate-500 focus:bg-slate-100 transition-all"
    />
  </label>
</template>
