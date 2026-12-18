<script setup lang="ts">
interface Props {
  forId?: string
  required?: boolean
}

withDefaults(defineProps<Props>(), {
  forId: undefined,
  required: false,
})
</script>

<template>
  <label
    :for="forId"
    class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-neutral-800"
  >
    <slot />
    <span v-if="required" class="ml-0.5 text-red-600">*</span>
  </label>
</template>
