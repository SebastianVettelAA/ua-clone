<script setup lang="ts">
interface Props {
  active?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  active: false,
  disabled: false,
})

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    type="button"
    :disabled="disabled"
    class="inline-flex items-center justify-center border px-3 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:line-through disabled:opacity-40"
    :class="
      active
        ? 'border-neutral-950 bg-neutral-950 text-white'
        : 'border-neutral-300 bg-white text-neutral-900 hover:border-neutral-950'
    "
    @click="emit('click')"
  >
    <slot />
  </button>
</template>
