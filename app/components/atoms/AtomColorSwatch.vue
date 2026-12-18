<script setup lang="ts">
interface Props {
  hex: string
  label: string
  active?: boolean
  size?: 'sm' | 'md'
}

withDefaults(defineProps<Props>(), {
  active: false,
  size: 'md',
})

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    type="button"
    :title="label"
    :aria-label="label"
    :aria-pressed="active"
    class="rounded-full border p-0.5 transition-all"
    :class="active ? 'border-neutral-950 scale-105' : 'border-neutral-300 hover:border-neutral-500'"
    @click="emit('click')"
  >
    <span
      class="block rounded-full border border-black/10"
      :class="size === 'sm' ? 'h-4 w-4' : 'h-6 w-6'"
      :style="{ backgroundColor: hex }"
    />
  </button>
</template>
