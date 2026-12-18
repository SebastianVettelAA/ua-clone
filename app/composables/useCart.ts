import { doc, setDoc } from 'firebase/firestore'
import type { CartItem, Order, Product, ProductVariant, ShippingMethod } from '~/types'
import {
  EXPRESS_SHIPPING_COST,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
} from '~/utils/format'

export function useCart() {
  const cartStore = useCartStore()
  const authStore = useAuthStore()
  const uiStore = useUiStore()
  const toast = useToast()

  async function syncCartToCloud(): Promise<void> {
    if (!import.meta.client || !authStore.user) return
    const fb = useNuxtApp().$firebase
    if (!fb?.isConfigured || !fb.db) return
    try {
      await setDoc(doc(fb.db, 'carts', authStore.user.uid), {
        userId: authStore.user.uid,
        items: cartStore.items,
        updatedAt: new Date().toISOString(),
      })
      cartStore.syncedWithCloud = true
    } catch {
      // Cloud senkronizasyon hatası kullanıcı akışını bloklamaz
    }
  }

  function addProductToCart(
    product: Product,
    variant: ProductVariant,
    sizeLabel: string,
    quantity = 1,
    openDrawer = true
  ): void {
    const sizeInfo = variant.sizes.find((s) => s.label === sizeLabel)
    if (!sizeInfo || sizeInfo.stock <= 0) {
      toast.warning('Stokta yok', 'Seçilen beden şu anda tükenmiş.')
      return
    }

    const item: CartItem = {
      productId: product.id,
      variantId: variant.id,
      size: sizeLabel,
      name: product.name,
      colorName: variant.colorName,
      imageUrl: variant.imageUrl,
      price: product.price,
      originalPrice: product.originalPrice,
      quantity: Math.min(quantity, sizeInfo.stock),
      maxStock: sizeInfo.stock,
    }

    cartStore.addItem(item)
    void syncCartToCloud()
    toast.success('Sepete eklendi', `${product.name} (${sizeLabel})`)
    if (openDrawer) {
      uiStore.openMiniCart()
    }
  }

  function updateItemQuantity(
    productId: string,
    variantId: string,
    size: string,
    quantity: number
  ): void {
    cartStore.updateQuantity(productId, variantId, size, quantity)
    void syncCartToCloud()
  }

  function removeItem(productId: string, variantId: string, size: string): void {
    cartStore.removeItem(productId, variantId, size)
    void syncCartToCloud()
    toast.info('Ürün sepetten çıkarıldı')
  }

  function calculateShippingCost(method: ShippingMethod): number {
    if (method === 'express') return EXPRESS_SHIPPING_COST
    return cartStore.subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST
  }

  async function placeOrder(params: {
    shippingAddress: Order['shippingAddress']
    shippingMethod: ShippingMethod
    paymentSummary: string
  }): Promise<{ ok: boolean; orderId?: string; error?: string }> {
    const userId = authStore.user?.uid
    if (!userId) {
      return { ok: false, error: 'Sipariş vermek için giriş yapmalısınız.' }
    }
    if (cartStore.isEmpty) {
      return { ok: false, error: 'Sepetiniz boş.' }
    }

    const shippingCost = calculateShippingCost(params.shippingMethod)
    const orderId = `ord-${Date.now()}`
    const orderNumber = `UA${String(Date.now()).slice(-7)}`

    const order: Order = {
      id: orderId,
      orderNumber,
      userId,
      items: cartStore.items.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        size: item.size,
        name: item.name,
        colorName: item.colorName,
        imageUrl: item.imageUrl,
        unitPrice: item.price,
        quantity: item.quantity,
      })),
      shippingAddress: params.shippingAddress,
      shippingMethod: params.shippingMethod,
      shippingCost,
      subtotal: cartStore.subtotal,
      discountTotal: cartStore.discountTotal,
      total: cartStore.subtotal + shippingCost,
      paymentSummary: params.paymentSummary,
      status: 'preparing',
      createdAt: new Date().toISOString(),
    }

    const fb = useNuxtApp().$firebase
    if (fb?.isConfigured && fb.db) {
      try {
        await setDoc(doc(fb.db, 'orders', orderId), order)
      } catch {
        return { ok: false, error: 'Sipariş kaydedilirken bir hata oluştu.' }
      }
    }

    if (import.meta.client) {
      window.sessionStorage.setItem(`ua-order-${orderId}`, JSON.stringify(order))
    }

    cartStore.clearCart()
    void syncCartToCloud()
    toast.success('Siparişiniz alındı', `Sipariş No: ${orderNumber}`)
    return { ok: true, orderId }
  }

  return {
    items: computed(() => cartStore.items),
    totalCount: computed(() => cartStore.totalCount),
    subtotal: computed(() => cartStore.subtotal),
    discountTotal: computed(() => cartStore.discountTotal),
    isEmpty: computed(() => cartStore.isEmpty),
    remainingForFreeShipping: computed(() => cartStore.remainingForFreeShipping),
    freeShippingProgress: computed(() => cartStore.freeShippingProgress),
    addProductToCart,
    updateItemQuantity,
    removeItem,
    calculateShippingCost,
    placeOrder,
    clearCart: () => {
      cartStore.clearCart()
      void syncCartToCloud()
    },
  }
}
