<script setup lang="ts">
interface Props {
  modelValue: number
  min?: number
  max?: number
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: 99,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function decrease(): void {
  if (props.modelValue > props.min) {
    emit('update:modelValue', props.modelValue - 1)
  }
}

function increase(): void {
  if (props.modelValue < props.max) {
    emit('update:modelValue', props.modelValue + 1)
  }
}
</script>

<template>
  <div class="inline-flex items-center border border-neutral-300 bg-white">
    <button
      type="button"
      aria-label="Adedi azalt"
      :disabled="disabled || modelValue <= min"
      class="flex h-9 w-9 items-center justify-center text-neutral-800 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
      @click="decrease"
    >
      <AtomIcon name="minus" :size="14" />
    </button>
    <span class="min-w-[2.25rem] text-center text-sm font-semibold text-neutral-950">
      {{ modelValue }}
    </span>
    <button
      type="button"
      aria-label="Adedi artır"
      :disabled="disabled || modelValue >= max"
      class="flex h-9 w-9 items-center justify-center text-neutral-800 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
      @click="increase"
    >
      <AtomIcon name="plus" :size="14" />
    </button>
  </div>
</template>
