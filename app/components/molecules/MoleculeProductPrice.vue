<script setup lang="ts">
interface Props {
  price: number
  originalPrice?: number | null
  discountPercent?: number
  isOutlet?: boolean
  isNew?: boolean
  size?: 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  originalPrice: null,
  discountPercent: 0,
  isOutlet: false,
  isNew: false,
  size: 'md',
})
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <AtomPrice
      :amount="price"
      :original-amount="originalPrice"
      :discount-percent="discountPercent"
      :size="size"
    />
    <AtomBadge v-if="isOutlet" variant="danger">Outlet</AtomBadge>
    <AtomBadge v-else-if="isNew" variant="dark">Yeni</AtomBadge>
  </div>
</template>
