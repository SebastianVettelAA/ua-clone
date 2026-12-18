<script setup lang="ts">
interface Props {
  modelValue: string
  id?: string
  type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'search'
  placeholder?: string
  disabled?: boolean
  hasError?: boolean
  autocomplete?: string
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  type: 'text',
  placeholder: '',
  disabled: false,
  hasError: false,
  autocomplete: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: []
  focus: []
  keydown: [event: KeyboardEvent]
}>()

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <input
    :id="id"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :autocomplete="autocomplete"
    class="w-full border bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder-neutral-400 transition-colors focus:outline-none disabled:cursor-not-allowed disabled:bg-neutral-100"
    :class="hasError ? 'border-red-600 focus:border-red-700' : 'border-neutral-300 focus:border-neutral-950'"
    @input="onInput"
    @blur="emit('blur')"
    @focus="emit('focus')"
    @keydown="emit('keydown', $event)"
  >
</template>
