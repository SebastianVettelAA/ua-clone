<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
})

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'h-4 w-4 border-2',
  md: 'h-7 w-7 border-2',
  lg: 'h-10 w-10 border-[3px]',
}
</script>

<template>
  <span
    role="status"
    aria-label="Yükleniyor"
    class="inline-block animate-spin rounded-full border-neutral-300 border-t-neutral-950"
    :class="sizeClasses[props.size]"
  />
</template>
