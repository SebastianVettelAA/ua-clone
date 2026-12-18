<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  fullWidth: false,
})

const variantClasses: Record<NonNullable<Props['variant']>, string> = {
  primary: 'bg-neutral-950 text-white hover:bg-neutral-800 border border-neutral-950',
  secondary: 'bg-neutral-100 text-neutral-950 hover:bg-neutral-200 border border-neutral-200',
  outline: 'bg-transparent text-neutral-950 border border-neutral-950 hover:bg-neutral-950 hover:text-white',
  ghost: 'bg-transparent text-neutral-900 border border-transparent hover:bg-neutral-100',
  danger: 'bg-red-700 text-white hover:bg-red-800 border border-red-700',
}

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm',
}

const buttonClasses = computed(() => [
  'inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-wide transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed',
  variantClasses[props.variant],
  sizeClasses[props.size],
  props.fullWidth ? 'w-full' : '',
])
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="buttonClasses"
  >
    <span
      v-if="loading"
      class="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden="true"
    />
    <slot />
  </button>
</template>
