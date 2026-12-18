<script setup lang="ts">
import type { ProductQueryParams } from '~/types'

const route = useRoute()
const uiStore = useUiStore()
const { fetchCategoryBySlug, fetchCollections, fetchProducts } = useProducts()

const slug = computed(() => String(route.params.slug || ''))
const filters = ref<ProductQueryParams>({
  category: slug.value,
  sort: 'featured',
  page: 1,
  limit: 12,
})

watch(slug, (nextSlug) => {
  filters.value = { ...filters.value, category: nextSlug, page: 1 }
})

const { data: metaData } = await useAsyncData(`cat-meta-${slug.value}`, async () => {
  const [category, collections] = await Promise.all([
    fetchCategoryBySlug(slug.value),
    fetchCollections(),
  ])
  return { category, collections }
})

const { data: productsRes, pending, error, refresh } = await useAsyncData(
  () => `cat-products-${slug.value}-${JSON.stringify(filters.value)}`,
  () => fetchProducts({ ...filters.value, category: slug.value }),
  { watch: [filters] }
)

function resetFilters(): void {
  filters.value = { category: slug.value, sort: 'featured', page: 1, limit: 12 }
}

useSeoMeta({
  title: () => `${metaData.value?.category.name ?? 'Kategori'} | UA Klon`,
  description: () => metaData.value?.category.description ?? 'Kategori ürünleri listesi.',
  ogTitle: () => `${metaData.value?.category.name ?? 'Kategori'} | UA Klon`,
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: metaData?.category.name ?? slug }]" />

    <div class="mt-4 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
      <div>
        <h1 class="text-2xl font-black uppercase tracking-tight md:text-3xl">
          {{ metaData?.category.name ?? slug }}
        </h1>
        <p v-if="metaData?.category.description" class="mt-1 text-sm text-neutral-600">
          {{ metaData.category.description }}
        </p>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-xs font-medium text-neutral-500">
          {{ productsRes?.meta.total ?? 0 }} ürün
        </span>
        <AtomButton variant="outline" size="sm" class="lg:hidden" @click="uiStore.openMobileFilter()">
          <AtomIcon name="filter" :size="14" /> Filtreler
        </AtomButton>
      </div>
    </div>

    <div class="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-4">
      <div class="hidden lg:block">
        <OrganismFilterSidebar
          v-model="filters"
          :collections="metaData?.collections ?? []"
          @reset="resetFilters"
        />
      </div>
      <div class="lg:col-span-3">
        <OrganismProductGrid
          :products="productsRes?.data ?? []"
          :loading="pending"
          :error="error ? 'Ürünler yüklenemedi.' : null"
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

    <Teleport to="body">
      <div v-if="uiStore.isMobileFilterOpen" class="fixed inset-0 z-50 flex justify-end lg:hidden">
        <div class="fixed inset-0 bg-black/50" @click="uiStore.closeMobileFilter()" />
        <div class="relative z-10 h-full w-80 max-w-[85vw] overflow-y-auto bg-white p-5 shadow-xl">
          <div class="mb-4 flex items-center justify-between">
            <span class="text-sm font-black uppercase">Filtreler</span>
            <button type="button" @click="uiStore.closeMobileFilter()">
              <AtomIcon name="close" :size="20" />
            </button>
          </div>
          <OrganismFilterSidebar
            v-model="filters"
            :collections="metaData?.collections ?? []"
            @reset="resetFilters"
          />
          <AtomButton variant="primary" full-width class="mt-6" @click="uiStore.closeMobileFilter()">
            Sonuçları Gör
          </AtomButton>
        </div>
      </div>
    </Teleport>
  </div>
</template>
