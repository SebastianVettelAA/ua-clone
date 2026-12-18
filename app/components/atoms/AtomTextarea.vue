<script setup lang="ts">
interface Props {
  modelValue: string
  id?: string
  rows?: number
  placeholder?: string
  hasError?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  rows: 3,
  placeholder: '',
  hasError: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onInput(event: Event): void {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <textarea
    :id="id"
    :rows="rows"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    class="w-full border bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder-neutral-400 transition-colors focus:outline-none disabled:cursor-not-allowed disabled:bg-neutral-100"
    :class="hasError ? 'border-red-600 focus:border-red-700' : 'border-neutral-300 focus:border-neutral-950'"
    @input="onInput"
  />
</template>
