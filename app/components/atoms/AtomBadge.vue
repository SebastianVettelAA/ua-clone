<script setup lang="ts">
interface Props {
  variant?: 'dark' | 'light' | 'danger' | 'success' | 'warning' | 'outline'
  size?: 'sm' | 'md'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'dark',
  size: 'sm',
})

const variantClasses: Record<NonNullable<Props['variant']>, string> = {
  dark: 'bg-neutral-950 text-white',
  light: 'bg-neutral-100 text-neutral-900',
  danger: 'bg-red-700 text-white',
  success: 'bg-emerald-700 text-white',
  warning: 'bg-amber-500 text-neutral-950',
  outline: 'border border-neutral-300 text-neutral-700 bg-white',
}

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'px-2 py-0.5 text-[11px]',
  md: 'px-2.5 py-1 text-xs',
}
</script>

<template>
  <span
    class="inline-flex items-center font-semibold uppercase tracking-wider"
    :class="[variantClasses[props.variant], sizeClasses[props.size]]"
  >
    <slot />
  </span>
</template>
