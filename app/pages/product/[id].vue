<script setup lang="ts">
const route = useRoute()
const { fetchProductById, fetchRelatedProducts } = useProducts()
const { addProductToCart } = useCart()
const favoritesStore = useFavoritesStore()
const toast = useToast()

const idOrSlug = computed(() => String(route.params.id || ''))

const { data, pending, error, refresh } = await useAsyncData(
  () => `product-detail-${idOrSlug.value}`,
  async () => {
    const product = await fetchProductById(idOrSlug.value)
    const related = await fetchRelatedProducts(product.id, 4)
    return { product, related }
  }
)

const selectedVariantId = ref('')
const selectedSize = ref('')
const activeImage = ref('')
const quantity = ref(1)

watch(
  () => data.value?.product,
  (product) => {
    if (!product) return
    const firstVariant = product.variants[0]
    selectedVariantId.value = firstVariant?.id ?? ''
    activeImage.value = firstVariant?.imageUrl ?? ''
    selectedSize.value = firstVariant?.sizes.find((s) => s.stock > 0)?.label ?? ''
  },
  { immediate: true }
)

const activeVariant = computed(() =>
  data.value?.product.variants.find((v) => v.id === selectedVariantId.value) ??
  data.value?.product.variants[0]
)

watch(activeVariant, (variant) => {
  if (variant) activeImage.value = variant.imageUrl
})

const isFav = computed(() =>
  data.value?.product ? favoritesStore.isFavorite(data.value.product.id) : false
)

function handleAddToCart(): void {
  if (!data.value?.product || !activeVariant.value || !selectedSize.value) {
    toast.warning('Beden seçin', 'Lütfen sepete eklemeden önce bir beden seçin.')
    return
  }
  addProductToCart(data.value.product, activeVariant.value, selectedSize.value, quantity.value, true)
}

function handleToggleFav(): void {
  if (!data.value?.product) return
  const added = favoritesStore.toggle(data.value.product.id)
  toast.info(added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı')
}

useSeoMeta({
  title: () => `${data.value?.product.name ?? 'Ürün Detayı'} | UA Klon`,
  description: () => data.value?.product.shortDescription ?? 'Ürün detay sayfası.',
  ogTitle: () => data.value?.product.name ?? 'Ürün Detayı',
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 lg:px-6">
    <div v-if="pending" class="grid grid-cols-1 gap-8 md:grid-cols-2">
      <AtomSkeleton height-class="aspect-[4/5]" />
      <div class="space-y-4">
        <AtomSkeleton height-class="h-8" width-class="w-3/4" />
        <AtomSkeleton height-class="h-6" width-class="w-1/3" />
        <AtomSkeleton height-class="h-24" />
      </div>
    </div>

    <MoleculeErrorState
      v-else-if="error || !data?.product"
      title="Ürün bulunamadı"
      message="Bu ürün kaldırılmış veya bağlantı hatalı olabilir."
      @retry="refresh()"
    />

    <template v-else>
      <MoleculeBreadcrumb
        :items="[
          { label: data.product.categorySlug, to: `/category/${data.product.categorySlug}` },
          { label: data.product.name },
        ]"
      />

      <div class="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div class="space-y-3">
          <div class="overflow-hidden bg-neutral-100">
            <img :src="activeImage" :alt="data.product.name" class="aspect-[4/5] w-full object-cover">
          </div>
          <div v-if="activeVariant" class="flex gap-2 overflow-x-auto">
            <button
              v-for="img in activeVariant.galleryUrls"
              :key="img"
              type="button"
              class="h-20 w-16 shrink-0 border-2"
              :class="activeImage === img ? 'border-neutral-950' : 'border-transparent'"
              @click="activeImage = img"
            >
              <img :src="img" :alt="data.product.name" class="h-full w-full object-cover">
            </button>
          </div>
        </div>

        <div class="space-y-5">
          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-neutral-500">
              SKU: {{ data.product.sku }}
            </p>
            <h1 class="mt-1 text-2xl font-black uppercase tracking-tight md:text-3xl">
              {{ data.product.name }}
            </h1>
            <AtomRating class="mt-2" :value="data.product.rating" :count="data.product.reviewCount" />
          </div>

          <MoleculeProductPrice
            :price="data.product.price"
            :original-price="data.product.originalPrice"
            :discount-percent="data.product.discountPercent"
            :is-outlet="data.product.isOutlet"
            :is-new="data.product.isNew"
            size="lg"
          />

          <p class="text-sm leading-relaxed text-neutral-700">{{ data.product.description }}</p>

          <div v-if="activeVariant">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide">
              Renk: <span class="text-neutral-600">{{ activeVariant.colorName }}</span>
            </p>
            <MoleculeColorPicker v-model="selectedVariantId" :variants="data.product.variants" />
          </div>

          <MoleculeSizeSelector
            v-if="activeVariant"
            v-model="selectedSize"
            :sizes="activeVariant.sizes"
          />

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <MoleculeQuantitySelector v-model="quantity" :max="10" />
            <AtomButton variant="primary" size="lg" class="flex-1" @click="handleAddToCart">
              Sepete Ekle
            </AtomButton>
            <AtomButton variant="outline" size="lg" aria-label="Favori" @click="handleToggleFav">
              <AtomIcon :name="isFav ? 'heart-filled' : 'heart'" :size="18" :class="isFav ? 'text-red-700' : ''" />
            </AtomButton>
          </div>

          <AtomDivider />

          <div>
            <h2 class="mb-2 text-xs font-bold uppercase tracking-wider">Öne Çıkan Özellikler</h2>
            <ul class="list-disc space-y-1 pl-5 text-sm text-neutral-700">
              <li v-for="feat in data.product.features" :key="feat">{{ feat }}</li>
            </ul>
          </div>
        </div>
      </div>

      <section v-if="data.related.length > 0" class="mt-16">
        <h2 class="mb-6 text-xl font-black uppercase tracking-tight">Benzer Ürünler</h2>
        <OrganismProductGrid :products="data.related" />
      </section>
    </template>
  </div>
</template>
