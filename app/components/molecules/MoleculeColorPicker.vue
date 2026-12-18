<script setup lang="ts">
import type { ProductVariant } from '~/types'

interface Props {
  variants: ProductVariant[]
  modelValue: string
  size?: 'sm' | 'md'
}

withDefaults(defineProps<Props>(), {
  size: 'md',
})

const emit = defineEmits<{
  'update:modelValue': [variantId: string]
}>()
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <AtomColorSwatch
      v-for="variant in variants"
      :key="variant.id"
      :hex="variant.colorHex"
      :label="variant.colorName"
      :active="modelValue === variant.id"
      :size="size"
      @click="emit('update:modelValue', variant.id)"
    />
  </div>
</template>
