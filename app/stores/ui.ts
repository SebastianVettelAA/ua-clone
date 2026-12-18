import { defineStore } from 'pinia'
import type { ActiveModal, Address, Product, ToastMessage, ToastType } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const isMiniCartOpen = ref(false)
  const isMobileMenuOpen = ref(false)
  const isMobileFilterOpen = ref(false)
  const activeModal = ref<ActiveModal>(null)
  const quickViewProduct = ref<Product | null>(null)
  const editingAddress = ref<Address | null>(null)
  const toasts = ref<ToastMessage[]>([])

  function openMiniCart(): void {
    isMiniCartOpen.value = true
  }

  function closeMiniCart(): void {
    isMiniCartOpen.value = false
  }

  function toggleMobileMenu(): void {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
  }

  function closeMobileMenu(): void {
    isMobileMenuOpen.value = false
  }

  function openMobileFilter(): void {
    isMobileFilterOpen.value = true
  }

  function closeMobileFilter(): void {
    isMobileFilterOpen.value = false
  }

  function openLoginModal(): void {
    activeModal.value = 'login'
  }

  function openAddressModal(address: Address | null = null): void {
    editingAddress.value = address
    activeModal.value = 'address'
  }

  function openQuickView(product: Product): void {
    quickViewProduct.value = product
    activeModal.value = 'quick-view'
  }

  function closeModal(): void {
    activeModal.value = null
    quickViewProduct.value = null
    editingAddress.value = null
  }

  function pushToast(
    title: string,
    type: ToastType = 'info',
    description?: string,
    durationMs = 3500
  ): string {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    toasts.value.push({ id, type, title, description, durationMs })
    if (import.meta.client) {
      window.setTimeout(() => {
        removeToast(id)
      }, durationMs)
    }
    return id
  }

  function removeToast(id: string): void {
    toasts.value = toasts.value.filter((item) => item.id !== id)
  }

  return {
    isMiniCartOpen,
    isMobileMenuOpen,
    isMobileFilterOpen,
    activeModal,
    quickViewProduct,
    editingAddress,
    toasts,
    openMiniCart,
    closeMiniCart,
    toggleMobileMenu,
    closeMobileMenu,
    openMobileFilter,
    closeMobileFilter,
    openLoginModal,
    openAddressModal,
    openQuickView,
    closeModal,
    pushToast,
    removeToast,
  }
})
