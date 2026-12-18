<script setup lang="ts">
import type { Product } from '~/types'

definePageMeta({
  layout: 'account',
})

const favoritesStore = useFavoritesStore()
const { fetchProducts } = useProducts()
const favoriteProducts = ref<Product[]>([])
const loading = ref(true)

async function loadFavorites(): Promise<void> {
  loading.value = true
  try {
    if (favoritesStore.productIds.length === 0) {
      favoriteProducts.value = []
      return
    }
    const res = await fetchProducts({ limit: 50 })
    favoriteProducts.value = res.data.filter((p) => favoritesStore.productIds.includes(p.id))
  } finally {
    loading.value = false
  }
}

watch(() => favoritesStore.productIds, () => {
  void loadFavorites()
}, { deep: true })

onMounted(() => {
  void loadFavorites()
})
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-black uppercase tracking-tight">
      Favorilerim ({{ favoritesStore.count }})
    </h1>
    <OrganismProductGrid
      :products="favoriteProducts"
      :loading="loading"
      empty-title="Favori ürününüz yok"
      empty-description="Beğendiğiniz ürünlerin sağ üstündeki kalp ikonuna tıklayarak listenize ekleyebilirsiniz."
    />
  </div>
</template>
