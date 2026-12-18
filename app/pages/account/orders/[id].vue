<script setup lang="ts">
import { doc, getDoc } from 'firebase/firestore'
import type { Order } from '~/types'
import { formatDate, formatPrice, getOrderStatusLabel } from '~/utils/format'

definePageMeta({
  layout: 'account',
  middleware: ['auth'],
})

const route = useRoute()
const orderId = computed(() => String(route.params.id || ''))
const order = ref<Order | null>(null)
const loading = ref(true)

onMounted(async () => {
  try {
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
  <div class="space-y-6">
    <MoleculeBreadcrumb :items="[{ label: 'Siparişlerim', to: '/account/orders' }, { label: order?.orderNumber || orderId }]" />
    <div v-if="loading" class="py-10 text-center">
      <AtomSpinner size="lg" />
    </div>
    <MoleculeEmptyState
      v-else-if="!order"
      title="Sipariş bulunamadı"
      action-label="Siparişlerime Dön"
      action-to="/account/orders"
    />
    <div v-else class="space-y-6 border border-neutral-200 p-6">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-4">
        <div>
          <h1 class="text-xl font-black">Sipariş #{{ order.orderNumber }}</h1>
          <p class="text-xs text-neutral-500">{{ formatDate(order.createdAt) }}</p>
        </div>
        <AtomBadge variant="success">{{ getOrderStatusLabel(order.status) }}</AtomBadge>
      </div>

      <div class="divide-y divide-neutral-100">
        <div
          v-for="item in order.items"
          :key="`${item.productId}-${item.variantId}-${item.size}`"
          class="flex items-center gap-4 py-3"
        >
          <img :src="item.imageUrl" :alt="item.name" class="h-16 w-14 bg-neutral-100 object-cover">
          <div class="flex-1 text-sm">
            <p class="font-semibold">{{ item.name }}</p>
            <p class="text-xs text-neutral-500">{{ item.colorName }} · {{ item.size }} · × {{ item.quantity }}</p>
          </div>
          <span class="text-sm font-bold">{{ formatPrice(item.unitPrice * item.quantity) }}</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 border-t border-neutral-200 pt-4 text-sm md:grid-cols-2">
        <div>
          <p class="text-xs font-bold uppercase text-neutral-500">Teslimat Adresi</p>
          <p class="mt-1 font-semibold">{{ order.shippingAddress.fullName }}</p>
          <p class="text-xs text-neutral-600">{{ order.shippingAddress.fullAddress }}</p>
          <p class="text-xs text-neutral-600">{{ order.shippingAddress.district }}, {{ order.shippingAddress.city }}</p>
        </div>
        <div class="space-y-1 text-right">
          <p class="text-xs text-neutral-600">Ara Toplam: {{ formatPrice(order.subtotal) }}</p>
          <p class="text-xs text-neutral-600">Kargo: {{ formatPrice(order.shippingCost) }}</p>
          <p class="text-base font-black">Toplam: {{ formatPrice(order.total) }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
