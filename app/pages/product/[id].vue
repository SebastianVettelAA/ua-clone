<script setup lang="ts">
import { addDoc, collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore'
import type { Review } from '~/types'
import { formatDate } from '~/utils/format'

const route = useRoute()
const uiStore = useUiStore()
const authStore = useAuthStore()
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

const reviews = ref<Review[]>([])
const reviewsLoading = ref(false)
const reviewRating = ref(5)
const reviewTitle = ref('')
const reviewComment = ref('')
const reviewSubmitting = ref(false)
const reviewError = ref('')

watch(
  () => data.value?.product,
  (product) => {
    if (!product) return
    const firstVariant = product.variants[0]
    selectedVariantId.value = firstVariant?.id ?? ''
    activeImage.value = firstVariant?.imageUrl ?? ''
    selectedSize.value = firstVariant?.sizes.find((s) => s.stock > 0)?.label ?? ''
    if (import.meta.client) {
      void loadReviews(product.id)
    }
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

async function loadReviews(productId: string): Promise<void> {
  const fb = useNuxtApp().$firebase
  if (!fb?.isConfigured || !fb.db) return
  reviewsLoading.value = true
  try {
    const q = query(collection(fb.db, 'reviews'), where('productId', '==', productId))
    const snap = await getDocs(q)
    reviews.value = snap.docs
      .map((d) => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id }))
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
  } catch {
    reviews.value = []
  } finally {
    reviewsLoading.value = false
  }
}

async function submitReview(): Promise<void> {
  reviewError.value = ''
  if (!authStore.user || !data.value?.product) {
    uiStore.openLoginModal()
    return
  }
  const title = reviewTitle.value.trim()
  const comment = reviewComment.value.trim()
  if (title.length < 3) {
    reviewError.value = 'Lütfen en az 3 karakterlik bir başlık yazın.'
    return
  }
  if (comment.length < 10) {
    reviewError.value = 'Lütfen en az 10 karakterlik bir yorum yazın.'
    return
  }

  const fb = useNuxtApp().$firebase
  if (!fb?.isConfigured || !fb.db) {
    reviewError.value = 'Firebase bağlantısı hazır değil.'
    return
  }

  reviewSubmitting.value = true
  try {
    const payload: Omit<Review, 'id'> = {
      productId: data.value.product.id,
      productName: data.value.product.name,
      userId: authStore.user.uid,
      userName: authStore.user.displayName || authStore.user.email || 'Üye',
      rating: reviewRating.value,
      title,
      comment,
      createdAt: new Date().toISOString(),
    }
    const createdRef = await addDoc(collection(fb.db, 'reviews'), payload)
    reviews.value = [{ ...payload, id: createdRef.id }, ...reviews.value]
    reviewTitle.value = ''
    reviewComment.value = ''
    reviewRating.value = 5
    toast.success('Yorumunuz eklendi', 'Değerlendirmeniz için teşekkürler.')
  } catch {
    reviewError.value = 'Yorum kaydedilemedi. Lütfen tekrar deneyin.'
  } finally {
    reviewSubmitting.value = false
  }
}

async function deleteReview(reviewId: string): Promise<void> {
  const fb = useNuxtApp().$firebase
  if (!fb?.isConfigured || !fb.db) return
  try {
    await deleteDoc(doc(fb.db, 'reviews', reviewId))
    reviews.value = reviews.value.filter((r) => r.id !== reviewId)
    toast.info('Yorum silindi')
  } catch {
    toast.error('Hata', 'Yorum silinemedi.')
  }
}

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

      <section class="mt-16 border-t border-neutral-200 pt-10">
        <div class="mb-6 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-xl font-black uppercase tracking-tight">
            Müşteri Değerlendirmeleri ({{ reviews.length }})
          </h2>
        </div>

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div class="border border-neutral-200 p-5">
            <h3 class="mb-3 text-sm font-bold uppercase tracking-wider">Yorum Yaz</h3>

            <div v-if="!authStore.isAuthenticated" class="space-y-3 text-sm text-neutral-600">
              <p>Bu ürün hakkında değerlendirme yapmak için giriş yapmalısınız.</p>
              <AtomButton variant="primary" full-width @click="uiStore.openLoginModal()">
                Giriş Yap / Google ile Devam Et
              </AtomButton>
            </div>

            <form v-else class="space-y-4" @submit.prevent="submitReview">
              <div>
                <AtomLabel>Puanınız</AtomLabel>
                <div class="flex items-center gap-1.5">
                  <button
                    v-for="star in 5"
                    :key="star"
                    type="button"
                    class="text-2xl leading-none transition-colors"
                    :class="star <= reviewRating ? 'text-amber-500' : 'text-neutral-300'"
                    :aria-label="`${star} yıldız`"
                    @click="reviewRating = star"
                  >
                    ★
                  </button>
                  <span class="ml-2 text-xs font-medium text-neutral-600">{{ reviewRating }} / 5</span>
                </div>
              </div>

              <MoleculeFormField id="review-title" label="Başlık" required>
                <AtomInput id="review-title" v-model="reviewTitle" placeholder="Kısa bir özet yazın" />
              </MoleculeFormField>

              <MoleculeFormField id="review-comment" label="Yorumunuz" required>
                <AtomTextarea
                  id="review-comment"
                  v-model="reviewComment"
                  :rows="4"
                  placeholder="Ürün kalitesi, kalıp ve performans hakkındaki deneyiminizi paylaşın."
                />
              </MoleculeFormField>

              <p v-if="reviewError" class="text-xs font-medium text-red-700" role="alert">
                {{ reviewError }}
              </p>

              <AtomButton type="submit" variant="primary" full-width :loading="reviewSubmitting">
                Yorumu Gönder
              </AtomButton>
            </form>
          </div>

          <div class="lg:col-span-2">
            <div v-if="reviewsLoading" class="py-10 text-center">
              <AtomSpinner size="lg" />
            </div>

            <div
              v-else-if="reviews.length === 0"
              class="border border-dashed border-neutral-300 p-8 text-center text-sm text-neutral-500"
            >
              Bu ürün için henüz yorum yapılmamış. İlk değerlendirmeyi sen yaz!
            </div>

            <div v-else class="space-y-4">
              <article
                v-for="review in reviews"
                :key="review.id"
                class="border border-neutral-200 p-5"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p class="text-sm font-bold text-neutral-950">{{ review.title }}</p>
                    <p class="mt-0.5 text-[11px] text-neutral-500">
                      {{ review.userName }} · {{ formatDate(review.createdAt) }}
                    </p>
                  </div>
                  <div class="flex items-center gap-3">
                    <AtomRating :value="review.rating" :show-value="false" />
                    <button
                      v-if="authStore.user && authStore.user.uid === review.userId"
                      type="button"
                      class="text-[11px] font-medium text-red-700 underline hover:text-red-900"
                      @click="deleteReview(review.id)"
                    >
                      Sil
                    </button>
                  </div>
                </div>
                <p class="mt-3 text-sm leading-relaxed text-neutral-700">{{ review.comment }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section v-if="data.related.length > 0" class="mt-16">
        <h2 class="mb-6 text-xl font-black uppercase tracking-tight">Benzer Ürünler</h2>
        <OrganismProductGrid :products="data.related" />
      </section>
    </template>
  </div>
</template>
