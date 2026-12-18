<script setup lang="ts">
interface Props {
  modelValue: boolean
  label: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

function onChange(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
}
</script>

<template>
  <label
    class="inline-flex cursor-pointer items-center gap-2.5 text-sm text-neutral-800"
    :class="disabled ? 'cursor-not-allowed opacity-50' : ''"
  >
    <input
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      class="h-4 w-4 accent-neutral-950"
      @change="onChange"
    >
    <span>{{ label }}</span>
  </label>
</template>
