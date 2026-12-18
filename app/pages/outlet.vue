<script setup lang="ts">
import type { ProductQueryParams } from '~/types'

const { fetchCollections, fetchProducts } = useProducts()
const filters = ref<ProductQueryParams>({
  outlet: true,
  sort: 'featured',
  page: 1,
  limit: 12,
})

const { data: collections } = await useAsyncData('outlet-collections', fetchCollections)
const { data: productsRes, pending, error, refresh } = await useAsyncData(
  () => `outlet-products-${JSON.stringify(filters.value)}`,
  () => fetchProducts({ ...filters.value, outlet: true }),
  { watch: [filters] }
)

function resetFilters(): void {
  filters.value = { outlet: true, sort: 'featured', page: 1, limit: 12 }
}

useSeoMeta({
  title: 'Outlet & İndirimli Ürünler | UA Klon',
  description: 'Seçili performans giyim ve ayakkabı ürünlerinde %35’e varan indirimler.',
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: 'Outlet' }]" />
    <div class="mt-4 bg-red-800 p-8 text-white">
      <p class="text-xs font-bold uppercase tracking-widest text-red-200">Sezon Fırsatı</p>
      <h1 class="mt-1 text-3xl font-black uppercase">Outlet %35’e Varan İndirim</h1>
      <p class="mt-2 text-sm text-red-100">Sınırlı stoklu indirimli ürünleri hemen keşfet.</p>
    </div>

    <div class="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-4">
      <div class="hidden lg:block">
        <OrganismFilterSidebar v-model="filters" :collections="collections ?? []" @reset="resetFilters" />
      </div>
      <div class="lg:col-span-3">
        <OrganismProductGrid
          :products="productsRes?.data ?? []"
          :loading="pending"
          :error="error ? 'Outlet ürünleri yüklenemedi.' : null"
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
