<script setup lang="ts">
import { formatPrice } from '~/utils/format'

const uiStore = useUiStore()
const {
  items,
  totalCount,
  subtotal,
  remainingForFreeShipping,
  freeShippingProgress,
  updateItemQuantity,
  removeItem,
} = useCart()
</script>

<template>
  <Teleport to="body">
    <div v-if="uiStore.isMiniCartOpen" class="fixed inset-0 z-50 flex justify-end">
      <div class="fixed inset-0 bg-black/50" @click="uiStore.closeMiniCart()" />
      <aside
        class="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        aria-label="Mini sepet"
      >
        <div class="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <h2 class="text-sm font-black uppercase tracking-wider text-neutral-950">
            Sepetim ({{ totalCount }})
          </h2>
          <button type="button" aria-label="Kapat" @click="uiStore.closeMiniCart()">
            <AtomIcon name="close" :size="20" />
          </button>
        </div>

        <div class="border-b border-neutral-100 bg-neutral-50 px-5 py-3">
          <p v-if="remainingForFreeShipping > 0" class="text-xs text-neutral-700">
            Ücretsiz kargo için <strong>{{ formatPrice(remainingForFreeShipping) }}</strong> daha ekleyin.
          </p>
          <p v-else class="text-xs font-semibold text-emerald-700">
            Ücretsiz standart kargo kazandınız.
          </p>
          <div class="mt-2 h-1.5 w-full overflow-hidden bg-neutral-200">
            <div
              class="h-full bg-neutral-950 transition-all duration-300"
              :style="{ width: `${freeShippingProgress}%` }"
            />
          </div>
        </div>

        <div class="flex-1 overflow-y-auto px-5">
          <MoleculeEmptyState
            v-if="items.length === 0"
            class="mt-8"
            title="Sepetiniz boş"
            description="Favori performans ürünlerinizi hemen keşfedin."
            action-label="Alışverişe Başla"
            action-to="/"
            @action="uiStore.closeMiniCart()"
          />
          <MoleculeCartItem
            v-for="item in items"
            :key="`${item.productId}-${item.variantId}-${item.size}`"
            :item="item"
            compact
            @update-quantity="updateItemQuantity(item.productId, item.variantId, item.size, $event)"
            @remove="removeItem(item.productId, item.variantId, item.size)"
          />
        </div>

        <div v-if="items.length > 0" class="space-y-3 border-t border-neutral-200 px-5 py-4">
          <div class="flex items-center justify-between text-sm">
            <span class="text-neutral-600">Ara Toplam</span>
            <span class="font-bold text-neutral-950">{{ formatPrice(subtotal) }}</span>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <NuxtLink to="/cart" @click="uiStore.closeMiniCart()">
              <AtomButton variant="outline" full-width>Sepete Git</AtomButton>
            </NuxtLink>
            <NuxtLink to="/checkout" @click="uiStore.closeMiniCart()">
              <AtomButton variant="primary" full-width>Ödemeye Geç</AtomButton>
            </NuxtLink>
          </div>
        </div>
      </aside>
    </div>
  </Teleport>
</template>
