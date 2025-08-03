<script setup lang="ts">
defineProps<{
  label: string
  modelValue: number
  icon?: string
  min: number
  max: number
}>()

const emit = defineEmits(['update:modelValue'])

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', Number(target.value))
}
</script>

<template>
  <label class="flex flex-col gap-8 w-64">
    <div class="flex text-sm text-slate-700">
      <span>{{ label }}</span>
      <span class="ml-auto">{{ modelValue }}{{ icon }}</span>
    </div>
    <input
      type="range"
      :min="min"
      :max="max"
      :value="modelValue"
      @input="handleInput"
      class="mt-2 w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer"
    />
  </label>
</template>
