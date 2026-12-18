<script setup lang="ts">
import type { Product } from '~/types'

interface Props {
  product: Product
}

const props = defineProps<Props>()

const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
const toast = useToast()

const selectedVariantId = ref(props.product.variants[0]?.id ?? '')

const activeVariant = computed(
  () => props.product.variants.find((v) => v.id === selectedVariantId.value) ?? props.product.variants[0]
)

const isFav = computed(() => favoritesStore.isFavorite(props.product.id))

function onToggleFavorite(): void {
  const added = favoritesStore.toggle(props.product.id)
  toast.info(added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı', props.product.name)
}
</script>

<template>
  <article class="group flex flex-col">
    <div class="relative overflow-hidden bg-neutral-100">
      <NuxtLink :to="`/product/${product.slug}`" class="block aspect-[4/5]">
        <img
          v-if="activeVariant"
          :src="activeVariant.imageUrl"
          :alt="product.name"
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        >
      </NuxtLink>

      <div class="absolute left-2 top-2 flex flex-col gap-1">
        <AtomBadge v-if="product.isOutlet" variant="danger">-%{{ product.discountPercent }}</AtomBadge>
        <AtomBadge v-else-if="product.isNew" variant="dark">Yeni</AtomBadge>
      </div>

      <div class="absolute right-2 top-2 flex flex-col gap-1.5">
        <button
          type="button"
          :aria-label="isFav ? 'Favoriden çıkar' : 'Favoriye ekle'"
          class="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-sm hover:bg-white"
          @click="onToggleFavorite"
        >
          <AtomIcon :name="isFav ? 'heart-filled' : 'heart'" :size="16" :class="isFav ? 'text-red-700' : ''" />
        </button>
        <button
          type="button"
          aria-label="Hızlı önizleme"
          class="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-sm hover:bg-white"
          @click="uiStore.openQuickView(product)"
        >
          <AtomIcon name="eye" :size="16" />
        </button>
      </div>
    </div>

    <div class="mt-3 flex flex-1 flex-col gap-1.5">
      <MoleculeColorPicker
        v-if="product.variants.length > 1"
        v-model="selectedVariantId"
        :variants="product.variants"
        size="sm"
      />
      <NuxtLink
        :to="`/product/${product.slug}`"
        class="line-clamp-2 text-sm font-semibold text-neutral-950 hover:underline"
      >
        {{ product.name }}
      </NuxtLink>
      <AtomRating :value="product.rating" :count="product.reviewCount" />
      <MoleculeProductPrice
        class="mt-auto pt-1"
        :price="product.price"
        :original-price="product.originalPrice"
        :discount-percent="product.discountPercent"
        size="sm"
      />
    </div>
  </article>
</template>
