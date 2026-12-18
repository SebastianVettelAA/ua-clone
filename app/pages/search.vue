<script setup lang="ts">
import type { ProductQueryParams } from '~/types'

const route = useRoute()
const { fetchProducts, fetchCollections } = useProducts()

const queryText = ref(String(route.query.q || ''))
const filters = ref<ProductQueryParams>({
  search: queryText.value || undefined,
  sort: (route.query.sort as ProductQueryParams['sort']) || 'featured',
  page: 1,
  limit: 12,
})

watch(
  () => route.query.q,
  (next) => {
    const q = String(next || '')
    queryText.value = q
    filters.value = { ...filters.value, search: q || undefined, page: 1 }
  }
)

const { data: collections } = await useAsyncData('search-collections', fetchCollections)
const { data: productsRes, pending, error, refresh } = await useAsyncData(
  () => `search-products-${JSON.stringify(filters.value)}`,
  () => fetchProducts(filters.value),
  { watch: [filters] }
)

function onSubmit(term: string): void {
  filters.value = { ...filters.value, search: term || undefined, page: 1 }
  void navigateTo({ path: '/search', query: term ? { q: term } : {} })
}

function resetFilters(): void {
  queryText.value = ''
  filters.value = { sort: 'featured', page: 1, limit: 12 }
}

useSeoMeta({
  title: 'Arama Sonuçları | UA Klon',
  description: 'Tüm performans spor giyim ve ayakkabı ürünlerinde arama yapın.',
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: 'Arama' }]" />
    <div class="mt-4 max-w-xl">
      <h1 class="mb-3 text-2xl font-black uppercase tracking-tight">Ürün Arama</h1>
      <MoleculeSearchBar v-model="queryText" @submit="onSubmit" />
    </div>

    <div class="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-4">
      <div class="hidden lg:block">
        <OrganismFilterSidebar v-model="filters" :collections="collections ?? []" @reset="resetFilters" />
      </div>
      <div class="lg:col-span-3">
        <p class="mb-4 text-xs text-neutral-500">
          {{ productsRes?.meta.total ?? 0 }} sonuç bulundu
        </p>
        <OrganismProductGrid
          :products="productsRes?.data ?? []"
          :loading="pending"
          :error="error ? 'Arama sırasında bir hata oluştu.' : null"
          @retry="refresh()"
        />
        <MoleculePagination
          v-if="productsRes?.meta"
          :page="productsRes.meta.page"
          :total-pages="productsRes.meta.totalPages"
          @change="filters = { ...filters, page: $event }"
        />
      </div>
    </div>
  </div>
</template>
