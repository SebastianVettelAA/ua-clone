<script setup lang="ts">
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_COST, formatPrice } from '~/utils/format'

const {
  items,
  totalCount,
  subtotal,
  discountTotal,
  remainingForFreeShipping,
  freeShippingProgress,
  updateItemQuantity,
  removeItem,
  clearCart,
} = useCart()

const shippingCost = computed(() =>
  subtotal.value === 0 || subtotal.value >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST
)
const grandTotal = computed(() => subtotal.value + shippingCost.value)
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: 'Sepetim' }]" />
    <div class="mt-4 flex items-end justify-between border-b border-neutral-200 pb-4">
      <h1 class="text-2xl font-black uppercase tracking-tight md:text-3xl">
        Sepetim ({{ totalCount }})
      </h1>
      <button
        v-if="items.length > 0"
        type="button"
        class="text-xs font-medium text-neutral-500 underline hover:text-red-700"
        @click="clearCart()"
      >
        Sepeti Temizle
      </button>
    </div>

    <MoleculeEmptyState
      v-if="items.length === 0"
      class="mt-8"
      title="Sepetiniz şu anda boş"
      description="Yeni sezon performans ürünlerini keşfedip sepetinize ekleyebilirsiniz."
      action-label="Alışverişe Başla"
      action-to="/"
    />

    <div v-else class="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <div class="mb-4 border border-neutral-200 bg-neutral-50 p-4">
          <p v-if="remainingForFreeShipping > 0" class="text-xs text-neutral-700">
            Ücretsiz standart kargo için <strong>{{ formatPrice(remainingForFreeShipping) }}</strong> daha ekleyin.
          </p>
          <p v-else class="text-xs font-semibold text-emerald-700">
            Siparişiniz ücretsiz standart kargo hakkı kazandı.
          </p>
          <div class="mt-2 h-1.5 w-full overflow-hidden bg-neutral-200">
            <div
              class="h-full bg-neutral-950 transition-all duration-300"
              :style="{ width: `${freeShippingProgress}%` }"
            />
          </div>
        </div>

        <MoleculeCartItem
          v-for="item in items"
          :key="`${item.productId}-${item.variantId}-${item.size}`"
          :item="item"
          @update-quantity="updateItemQuantity(item.productId, item.variantId, item.size, $event)"
          @remove="removeItem(item.productId, item.variantId, item.size)"
        />
      </div>

      <aside class="h-fit border border-neutral-200 bg-neutral-50 p-6 space-y-4">
        <h2 class="text-sm font-black uppercase tracking-wider">Sipariş Özeti</h2>
        <div class="space-y-2 text-sm">
          <div class="flex justify-between text-neutral-600">
            <span>Ara Toplam</span>
            <span>{{ formatPrice(subtotal) }}</span>
          </div>
          <div v-if="discountTotal > 0" class="flex justify-between text-emerald-700">
            <span>İndirim Kazancı</span>
            <span>-{{ formatPrice(discountTotal) }}</span>
          </div>
          <div class="flex justify-between text-neutral-600">
            <span>Kargo</span>
            <span>{{ shippingCost === 0 ? 'Ücretsiz' : formatPrice(shippingCost) }}</span>
          </div>
        </div>
        <AtomDivider />
        <div class="flex justify-between text-base font-black">
          <span>Toplam</span>
          <span>{{ formatPrice(grandTotal) }}</span>
        </div>
        <NuxtLink to="/checkout" class="block pt-2">
          <AtomButton variant="primary" size="lg" full-width>Ödemeye Geç</AtomButton>
        </NuxtLink>
        <NuxtLink to="/" class="block text-center text-xs font-semibold underline">
          Alışverişe Devam Et
        </NuxtLink>
      </aside>
    </div>
  </div>
</template>
