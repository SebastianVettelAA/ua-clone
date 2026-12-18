export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return

  const cartStore = useCartStore()
  if (cartStore.items.length === 0) {
    cartStore.loadLocal()
  }

  if (cartStore.isEmpty) {
    const toast = useToast()
    toast.warning('Sepetiniz boş', 'Ödeme adımına geçmek için ürün ekleyin.')
    return navigateTo('/cart')
  }
})
