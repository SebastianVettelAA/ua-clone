<script setup lang="ts">
import { doc, getDoc } from 'firebase/firestore'
import type { Order } from '~/types'
import { formatDate, formatPrice, getOrderStatusLabel } from '~/utils/format'

definePageMeta({
  layout: 'checkout',
})

const route = useRoute()
const orderId = computed(() => String(route.params.id || ''))
const order = ref<Order | null>(null)
const loading = ref(true)

onMounted(async () => {
  try {
    const cached = window.sessionStorage.getItem(`ua-order-${orderId.value}`)
    if (cached) {
      order.value = JSON.parse(cached) as Order
      return
    }
    const fb = useNuxtApp().$firebase
    if (fb?.isConfigured && fb.db) {
      const snap = await getDoc(doc(fb.db, 'orders', orderId.value))
      if (snap.exists()) {
        order.value = snap.data() as Order
      }
    }
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="mx-auto max-w-2xl border border-neutral-200 bg-white p-8 text-center">
    <div v-if="loading" class="py-10">
      <AtomSpinner size="lg" />
    </div>
    <template v-else>
      <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        <AtomIcon name="check" :size="28" />
      </div>
      <h1 class="mt-4 text-2xl font-black uppercase tracking-tight">Siparişiniz Alındı</h1>
      <p v-if="order" class="mt-2 text-sm text-neutral-600">
        Sipariş Numaranız: <strong class="text-neutral-950">{{ order.orderNumber }}</strong> ·
        {{ formatDate(order.createdAt) }}
      </p>
      <div v-if="order" class="mt-6 border-t border-neutral-200 pt-4 text-left text-sm space-y-2">
        <div class="flex justify-between">
          <span class="text-neutral-600">Durum</span>
          <AtomBadge variant="success">{{ getOrderStatusLabel(order.status) }}</AtomBadge>
        </div>
        <div class="flex justify-between">
          <span class="text-neutral-600">Teslimat</span>
          <span class="font-medium">{{ order.shippingAddress.district }}, {{ order.shippingAddress.city }}</span>
        </div>
        <div class="flex justify-between font-bold">
          <span>Toplam</span>
          <span>{{ formatPrice(order.total) }}</span>
        </div>
      </div>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <NuxtLink to="/account/orders">
          <AtomButton variant="primary">Siparişlerime Git</AtomButton>
        </NuxtLink>
        <NuxtLink to="/">
          <AtomButton variant="outline">Ana Sayfaya Dön</AtomButton>
        </NuxtLink>
      </div>
    </template>
  </div>
</template>
