<script setup lang="ts">
import type { ProductQueryParams, SportType } from '~/types'
import { getCategoryContext, isVirtualParentSlug } from '~/utils/categoryTree'

const route = useRoute()
const uiStore = useUiStore()
const { fetchCategoryBySlug, fetchCollections, fetchProducts } = useProducts()

const slug = computed(() => String(route.params.slug || ''))
const categoryCtx = computed(() => getCategoryContext(slug.value))
const isVirtual = computed(() => isVirtualParentSlug(slug.value))

function buildInitialFilters(): ProductQueryParams {
  const ctx = getCategoryContext(slug.value)
  const searchFromQuery = typeof route.query.search === 'string' ? route.query.search : undefined
  const sportFromQuery = typeof route.query.sport === 'string' ? (route.query.sport as SportType) : undefined

  return {
    category: isVirtualParentSlug(slug.value) ? undefined : slug.value,
    gender: ctx?.genderFilter,
    sport: sportFromQuery,
    search: searchFromQuery,
    sort: 'featured',
    page: 1,
    limit: 12,
  }
}

const filters = ref<ProductQueryParams>(buildInitialFilters())

watch(
  [slug, () => route.query.search, () => route.query.sport],
  () => {
    filters.value = buildInitialFilters()
  }
)

const { data: metaData } = await useAsyncData(
  () => `cat-meta-${slug.value}`,
  async () => {
    const [category, collections] = await Promise.all([
      isVirtualParentSlug(slug.value)
        ? Promise.resolve(null)
        : fetchCategoryBySlug(slug.value).catch(() => null),
      fetchCollections(),
    ])
    return { category, collections }
  },
  { watch: [slug] }
)

const { data: productsRes, pending, error, refresh } = await useAsyncData(
  () => `cat-products-${slug.value}-${JSON.stringify(filters.value)}`,
  () => fetchProducts(filters.value),
  { watch: [filters] }
)

const pageTitle = computed(() => categoryCtx.value?.title ?? metaData.value?.category?.name ?? slug.value)
const pageDescription = computed(
  () => categoryCtx.value?.description ?? metaData.value?.category?.description ?? ''
)
const breadcrumbs = computed(
  () => categoryCtx.value?.breadcrumbs ?? [{ label: pageTitle.value }]
)

function resetFilters(): void {
  filters.value = buildInitialFilters()
}

useSeoMeta({
  title: () => `${pageTitle.value} | UA Klon`,
  description: () => pageDescription.value || 'Kategori ürünleri listesi.',
  ogTitle: () => `${pageTitle.value} | UA Klon`,
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 lg:px-6">
    <MoleculeBreadcrumb :items="breadcrumbs" />

    <div class="mt-4 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
      <div>
        <h1 class="text-2xl font-black tracking-tight md:text-3xl">
          {{ pageTitle }}
        </h1>
        <p v-if="pageDescription" class="mt-1 text-sm text-neutral-600">
          {{ pageDescription }}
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
          :category-heading="categoryCtx?.sidebarHeading ?? ''"
          :category-heading-to="categoryCtx?.sidebarHeadingTo ?? ''"
          :category-links="categoryCtx?.sidebarLinks ?? []"
          :active-search="filters.search ?? ''"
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
            :category-heading="categoryCtx?.sidebarHeading ?? ''"
            :category-heading-to="categoryCtx?.sidebarHeadingTo ?? ''"
            :category-links="categoryCtx?.sidebarLinks ?? []"
            :active-search="filters.search ?? ''"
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
