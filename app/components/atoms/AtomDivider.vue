<script setup lang="ts">
interface Props {
  label?: string
}

withDefaults(defineProps<Props>(), {
  label: undefined,
})
</script>

<template>
  <div v-if="label" class="my-4 flex items-center gap-3">
    <div class="h-px flex-1 bg-neutral-200" />
    <span class="text-xs font-medium uppercase tracking-wider text-neutral-500">{{ label }}</span>
    <div class="h-px flex-1 bg-neutral-200" />
  </div>
  <div v-else class="my-4 h-px w-full bg-neutral-200" />
</template>
