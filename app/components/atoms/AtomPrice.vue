<script setup lang="ts">
import { formatPrice } from '~/utils/format'

interface Props {
  amount: number
  originalAmount?: number | null
  discountPercent?: number
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  originalAmount: null,
  discountPercent: 0,
  size: 'md',
})

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-2xl',
}

const hasDiscount = computed(() =>
  Boolean(props.originalAmount && props.originalAmount > props.amount)
)
</script>

<template>
  <div class="inline-flex flex-wrap items-baseline gap-2">
    <span
      class="font-bold"
      :class="[sizeClasses[size], hasDiscount ? 'text-red-700' : 'text-neutral-950']"
    >
      {{ formatPrice(amount) }}
    </span>
    <span
      v-if="hasDiscount && originalAmount"
      class="text-xs text-neutral-400 line-through"
    >
      {{ formatPrice(originalAmount) }}
    </span>
    <span
      v-if="hasDiscount && discountPercent > 0"
      class="bg-red-50 px-1.5 py-0.5 text-[11px] font-semibold text-red-700"
    >
      -%{{ discountPercent }}
    </span>
  </div>
</template>
