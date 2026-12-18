<script setup lang="ts">
import type { ProductSize } from '~/types'

interface Props {
  sizes: ProductSize[]
  modelValue: string
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [size: string]
}>()
</script>

<template>
  <div>
    <div class="mb-2 flex items-center justify-between text-xs">
      <span class="font-semibold uppercase tracking-wide text-neutral-900">Beden Seçimi</span>
      <span v-if="modelValue" class="text-neutral-500">Seçili: {{ modelValue }}</span>
    </div>
    <div class="flex flex-wrap gap-2">
      <AtomTag
        v-for="size in sizes"
        :key="size.label"
        :active="modelValue === size.label"
        :disabled="size.stock <= 0"
        @click="emit('update:modelValue', size.label)"
      >
        {{ size.label }}
      </AtomTag>
    </div>
  </div>
</template>
