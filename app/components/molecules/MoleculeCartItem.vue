<script setup lang="ts">
import type { CartItem } from '~/types'

interface Props {
  item: CartItem
  compact?: boolean
}

withDefaults(defineProps<Props>(), {
  compact: false,
})

const emit = defineEmits<{
  updateQuantity: [quantity: number]
  remove: []
}>()
</script>

<template>
  <div class="flex gap-4 border-b border-neutral-200 py-4">
    <img
      :src="item.imageUrl"
      :alt="item.name"
      class="shrink-0 bg-neutral-100 object-cover"
      :class="compact ? 'h-20 w-16' : 'h-28 w-24'"
    >
    <div class="flex flex-1 flex-col justify-between gap-2">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h4 class="text-sm font-semibold text-neutral-950">{{ item.name }}</h4>
          <p class="mt-0.5 text-xs text-neutral-500">
            {{ item.colorName }} · Beden: {{ item.size }}
          </p>
        </div>
        <button
          type="button"
          aria-label="Ürünü kaldır"
          class="p-1 text-neutral-400 hover:text-red-700"
          @click="emit('remove')"
        >
          <AtomIcon name="trash" :size="16" />
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <MoleculeQuantitySelector
          :model-value="item.quantity"
          :max="item.maxStock"
          @update:model-value="emit('updateQuantity', $event)"
        />
        <AtomPrice
          :amount="item.price * item.quantity"
          :original-amount="item.originalPrice ? item.originalPrice * item.quantity : null"
          size="sm"
        />
      </div>
    </div>
  </div>
</template>
