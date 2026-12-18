<script setup lang="ts">
interface Props {
  value: number
  count?: number
  showValue?: boolean
}

withDefaults(defineProps<Props>(), {
  count: undefined,
  showValue: true,
})
</script>

<template>
  <div class="inline-flex items-center gap-1 text-xs text-neutral-700">
    <div class="flex items-center" :aria-label="`${value} / 5 yıldız`">
      <svg
        v-for="star in 5"
        :key="star"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        :class="star <= Math.round(value) ? 'text-neutral-950' : 'text-neutral-300'"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.8-5.4 2.8 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
      </svg>
    </div>
    <span v-if="showValue" class="font-medium text-neutral-900">{{ value.toFixed(1) }}</span>
    <span v-if="count !== undefined" class="text-neutral-500">({{ count }})</span>
  </div>
</template>
