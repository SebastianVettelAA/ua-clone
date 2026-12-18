<script setup lang="ts">
export interface SelectOption {
  value: string
  label: string
}

interface Props {
  modelValue: string
  options: SelectOption[]
  id?: string
  placeholder?: string
  hasError?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  placeholder: undefined,
  hasError: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onChange(event: Event): void {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <select
    :id="id"
    :value="modelValue"
    :disabled="disabled"
    class="w-full border bg-white px-3.5 py-2.5 text-sm text-neutral-950 transition-colors focus:outline-none disabled:cursor-not-allowed disabled:bg-neutral-100"
    :class="hasError ? 'border-red-600 focus:border-red-700' : 'border-neutral-300 focus:border-neutral-950'"
    @change="onChange"
  >
    <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
    <option
      v-for="opt in options"
      :key="opt.value"
      :value="opt.value"
    >
      {{ opt.label }}
    </option>
  </select>
</template>
