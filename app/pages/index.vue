<script setup lang="ts">
const { fetchBanners, fetchCategories, fetchCollections, fetchFeaturedProducts, fetchNewProducts } = useProducts()
const catalogStore = useCatalogStore()

const { data, pending, error, refresh } = await useAsyncData('home-page', async () => {
  const [heroBanners, midBanners, categories, collections, featured, newest] = await Promise.all([
    fetchBanners('hero'),
    fetchBanners('mid'),
    fetchCategories(),
    fetchCollections(),
    fetchFeaturedProducts(8),
    fetchNewProducts(4),
  ])
  catalogStore.setCatalog({ categories, collections, campaigns: [], banners: [...heroBanners, ...midBanners] })
  return { heroBanners, midBanners, categories, collections, featured, newest }
})

useSeoMeta({
  title: 'Performans Spor Giyim & Ayakkabı | UA Klon',
  description: 'Koşu, antrenman ve günlük kullanım için performans spor giyim, ayakkabı ve aksesuarları keşfedin.',
  ogTitle: 'Performans Spor Giyim & Ayakkabı | UA Klon',
  ogDescription: 'Yeni sezon koleksiyonları, öne çıkan ürünler ve Outlet fırsatları.',
})
</script>

<template>
  <div>
    <OrganismHeroCarousel v-if="data?.heroBanners?.length" :banners="data.heroBanners" />

    <div class="mx-auto max-w-7xl space-y-16 px-4 py-12 lg:px-6">
      <section>
        <div class="mb-6 flex items-end justify-between">
          <div>
            <h2 class="text-xl font-black uppercase tracking-tight">Popüler Kategoriler</h2>
            <p class="mt-1 text-xs text-neutral-500">İhtiyacına uygun ekipmanı hızlıca bul.</p>
          </div>
          <NuxtLink to="/search" class="text-xs font-bold uppercase underline">Tümünü Gör</NuxtLink>
        </div>
        <div v-if="pending" class="grid grid-cols-2 gap-4 md:grid-cols-5">
          <AtomSkeleton v-for="n in 5" :key="n" height-class="aspect-square" />
        </div>
        <div v-else-if="data?.categories" class="grid grid-cols-2 gap-4 md:grid-cols-5">
          <NuxtLink
            v-for="cat in data.categories.slice(0, 5)"
            :key="cat.id"
            :to="`/category/${cat.slug}`"
            class="group relative overflow-hidden bg-neutral-100"
          >
            <img :src="cat.imageUrl" :alt="cat.name" class="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105">
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
              <p class="text-xs font-bold uppercase tracking-wide">{{ cat.name }}</p>
            </div>
          </NuxtLink>
        </div>
      </section>

      <section>
        <div class="mb-6 flex items-end justify-between">
          <div>
            <h2 class="text-xl font-black uppercase tracking-tight">Öne Çıkan Ürünler</h2>
            <p class="mt-1 text-xs text-neutral-500">En çok tercih edilen performans parçaları.</p>
          </div>
          <NuxtLink to="/search?sort=featured" class="text-xs font-bold uppercase underline">Tümü</NuxtLink>
        </div>
        <OrganismProductGrid
          :products="data?.featured ?? []"
          :loading="pending"
          :error="error ? 'Öne çıkan ürünler yüklenemedi.' : null"
          @retry="refresh()"
        />
      </section>

      <section v-if="data?.midBanners?.[0]" class="relative overflow-hidden bg-neutral-950 text-white">
        <img :src="data.midBanners[0].imageUrl" :alt="data.midBanners[0].title" class="h-64 w-full object-cover opacity-70 md:h-80">
        <div class="absolute inset-0 flex flex-col items-start justify-center bg-black/30 p-8 md:p-12">
          <h2 class="text-2xl font-black uppercase md:text-4xl">{{ data.midBanners[0].title }}</h2>
          <p class="mt-2 max-w-lg text-sm text-neutral-200">{{ data.midBanners[0].subtitle }}</p>
          <NuxtLink :to="data.midBanners[0].ctaUrl" class="mt-5">
            <AtomButton variant="secondary">{{ data.midBanners[0].ctaLabel }}</AtomButton>
          </NuxtLink>
        </div>
      </section>

      <section v-if="data?.collections">
        <h2 class="mb-6 text-xl font-black uppercase tracking-tight">Koleksiyonlar</h2>
        <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
          <NuxtLink
            v-for="col in data.collections"
            :key="col.id"
            :to="`/collection/${col.slug}`"
            class="border border-neutral-200 p-4 transition-colors hover:border-neutral-950"
          >
            <p class="text-sm font-black uppercase">{{ col.name }}</p>
            <p class="mt-1 text-xs text-neutral-500">{{ col.tagline }}</p>
          </NuxtLink>
        </div>
      </section>

      <section>
        <div class="mb-6 flex items-end justify-between">
          <h2 class="text-xl font-black uppercase tracking-tight">Yeni Gelenler</h2>
          <NuxtLink to="/search?sort=newest" class="text-xs font-bold uppercase underline">Tümü</NuxtLink>
        </div>
        <OrganismProductGrid :products="data?.newest ?? []" :loading="pending" />
      </section>
    </div>
  </div>
</template>
