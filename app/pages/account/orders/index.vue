<script setup lang="ts">
import { collection, getDocs, query, where } from 'firebase/firestore'
import type { Order } from '~/types'
import { formatDate, formatPrice, getOrderStatusLabel } from '~/utils/format'

definePageMeta({
  layout: 'account',
  middleware: ['auth'],
})

const authStore = useAuthStore()
const orders = ref<Order[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    const fb = useNuxtApp().$firebase
    if (fb?.isConfigured && fb.db && authStore.user) {
      const q = query(collection(fb.db, 'orders'), where('userId', '==', authStore.user.uid))
      const snap = await getDocs(q)
      orders.value = snap.docs
        .map((d) => d.data() as Order)
        .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    }
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-black uppercase tracking-tight">Siparişlerim</h1>
    <div v-if="loading" class="py-10 text-center">
      <AtomSpinner size="lg" />
    </div>
    <MoleculeEmptyState
      v-else-if="orders.length === 0"
      title="Henüz siparişiniz yok"
      description="İlk siparişinizi verdiğinizde burada görüntülenecektir."
      action-label="Alışverişe Başla"
      action-to="/"
    />
    <div v-else class="space-y-4">
      <NuxtLink
        v-for="order in orders"
        :key="order.id"
        :to="`/account/orders/${order.id}`"
        class="block border border-neutral-200 p-5 transition-colors hover:border-neutral-950"
      >
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="text-sm font-black">Sipariş #{{ order.orderNumber }}</p>
            <p class="text-xs text-neutral-500">{{ formatDate(order.createdAt) }} · {{ order.items.length }} ürün</p>
          </div>
          <div class="flex items-center gap-3">
            <AtomBadge variant="dark">{{ getOrderStatusLabel(order.status) }}</AtomBadge>
            <span class="text-sm font-bold">{{ formatPrice(order.total) }}</span>
          </div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
