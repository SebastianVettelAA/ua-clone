<script setup lang="ts">
import { collection, getDocs, query, where } from 'firebase/firestore'
import type { Review } from '~/types'
import { formatDate } from '~/utils/format'

definePageMeta({
  layout: 'account',
  middleware: ['auth'],
})

const authStore = useAuthStore()
const reviews = ref<Review[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    const fb = useNuxtApp().$firebase
    if (fb?.isConfigured && fb.db && authStore.user) {
      const q = query(collection(fb.db, 'reviews'), where('userId', '==', authStore.user.uid))
      const snap = await getDocs(q)
      reviews.value = snap.docs.map((d) => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id }))
    }
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-black uppercase tracking-tight">Yorumlarım</h1>
    <div v-if="loading" class="py-10 text-center">
      <AtomSpinner size="lg" />
    </div>
    <MoleculeEmptyState
      v-else-if="reviews.length === 0"
      title="Henüz değerlendirmeniz yok"
      description="Satın aldığınız ürünler hakkında yaptığınız yorumlar burada listelenir."
      action-label="Ürünleri Keşfet"
      action-to="/search"
    />
    <div v-else class="space-y-4">
      <article v-for="review in reviews" :key="review.id" class="border border-neutral-200 p-5">
        <div class="flex items-center justify-between">
          <p class="text-sm font-bold">{{ review.productName }}</p>
          <AtomRating :value="review.rating" :show-value="false" />
        </div>
        <p class="mt-2 text-sm font-semibold">{{ review.title }}</p>
        <p class="mt-1 text-xs text-neutral-600">{{ review.comment }}</p>
        <p class="mt-2 text-[11px] text-neutral-400">{{ formatDate(review.createdAt) }}</p>
      </article>
    </div>
  </div>
</template>
