<script setup lang="ts">
import type { Product } from '~/types'

interface Props {
  products: Product[]
  loading?: boolean
  error?: string | null
  emptyTitle?: string
  emptyDescription?: string
}

withDefaults(defineProps<Props>(), {
  loading: false,
  error: null,
  emptyTitle: 'Ürün bulunamadı',
  emptyDescription: 'Filtrelerinizi değiştirerek tekrar deneyebilirsiniz.',
})

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <MoleculeProductCardSkeleton v-if="loading" :count="8" />
  <MoleculeErrorState v-else-if="error" :message="error" @retry="emit('retry')" />
  <MoleculeEmptyState
    v-else-if="products.length === 0"
    :title="emptyTitle"
    :description="emptyDescription"
    action-label="Tüm Ürünleri Gör"
    action-to="/search"
  />
  <div v-else class="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
    <OrganismProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
    />
  </div>
</template>
