import { defineStore } from 'pinia'
import type { CartItem } from '~/types'
import { FREE_SHIPPING_THRESHOLD } from '~/utils/format'

const STORAGE_KEY = 'ua-clone-cart'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const syncedWithCloud = ref(false)

  const totalCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  const discountTotal = computed(() =>
    items.value.reduce((sum, item) => {
      if (item.originalPrice && item.originalPrice > item.price) {
        return sum + (item.originalPrice - item.price) * item.quantity
      }
      return sum
    }, 0)
  )

  const isEmpty = computed(() => items.value.length === 0)

  const remainingForFreeShipping = computed(() =>
    Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal.value)
  )

  const freeShippingProgress = computed(() =>
    Math.min(100, Math.round((subtotal.value / FREE_SHIPPING_THRESHOLD) * 100))
  )

  function persistLocal(): void {
    if (import.meta.client) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
    }
  }

  function loadLocal(): void {
    if (!import.meta.client) return
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as CartItem[]
      if (Array.isArray(parsed)) {
        items.value = parsed
      }
    } catch {
      items.value = []
    }
  }

  function setItems(nextItems: CartItem[]): void {
    items.value = nextItems
    persistLocal()
  }

  function addItem(newItem: CartItem): void {
    const existing = items.value.find(
      (i) =>
        i.productId === newItem.productId &&
        i.variantId === newItem.variantId &&
        i.size === newItem.size
    )
    if (existing) {
      existing.quantity = Math.min(existing.quantity + newItem.quantity, existing.maxStock)
    } else {
      items.value.push({ ...newItem })
    }
    persistLocal()
  }

  function updateQuantity(productId: string, variantId: string, size: string, quantity: number): void {
    const target = items.value.find(
      (i) => i.productId === productId && i.variantId === variantId && i.size === size
    )
    if (!target) return
    if (quantity <= 0) {
      removeItem(productId, variantId, size)
      return
    }
    target.quantity = Math.min(quantity, target.maxStock)
    persistLocal()
  }

  function removeItem(productId: string, variantId: string, size: string): void {
    items.value = items.value.filter(
      (i) => !(i.productId === productId && i.variantId === variantId && i.size === size)
    )
    persistLocal()
  }

  function clearCart(): void {
    items.value = []
    persistLocal()
  }

  return {
    items,
    syncedWithCloud,
    totalCount,
    subtotal,
    discountTotal,
    isEmpty,
    remainingForFreeShipping,
    freeShippingProgress,
    loadLocal,
    setItems,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  }
})
