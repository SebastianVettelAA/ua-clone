<script setup lang="ts">
const route = useRoute()
const { fetchCollectionBySlug, fetchProducts } = useProducts()

const slug = computed(() => String(route.params.slug || ''))
const page = ref(1)

const { data: collection } = await useAsyncData(`col-${slug.value}`, () => fetchCollectionBySlug(slug.value))
const { data: productsRes, pending, error, refresh } = await useAsyncData(
  () => `col-products-${slug.value}-${page.value}`,
  () => fetchProducts({ collection: slug.value, page: page.value, limit: 12 }),
  { watch: [page] }
)

useSeoMeta({
  title: () => `${collection.value?.name ?? 'Koleksiyon'} | UA Klon`,
  description: () => collection.value?.description ?? 'Koleksiyon ürünleri.',
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: collection?.name ?? slug }]" />
    <div v-if="collection" class="mt-4 border border-neutral-200 bg-neutral-950 p-8 text-white">
      <p class="text-xs font-bold uppercase tracking-widest text-neutral-400">{{ collection.tagline }}</p>
      <h1 class="mt-1 text-3xl font-black uppercase">{{ collection.name }}</h1>
      <p class="mt-2 max-w-2xl text-sm text-neutral-300">{{ collection.description }}</p>
    </div>

    <div class="mt-8">
      <OrganismProductGrid
        :products="productsRes?.data ?? []"
        :loading="pending"
        :error="error ? 'Koleksiyon ürünleri yüklenemedi.' : null"
        @retry="refresh()"
      />
      <MoleculePagination
        v-if="productsRes?.meta"
        :page="productsRes.meta.page"
        :total-pages="productsRes.meta.totalPages"
        @change="page = $event"
      />
    </div>
  </div>
</template>
