import { defineStore } from 'pinia'

const STORAGE_KEY = 'ua-clone-favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  const productIds = ref<string[]>([])

  const count = computed(() => productIds.value.length)

  function isFavorite(productId: string): boolean {
    return productIds.value.includes(productId)
  }

  function persistLocal(): void {
    if (import.meta.client) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(productIds.value))
    }
  }

  function loadLocal(): void {
    if (!import.meta.client) return
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as string[]
      if (Array.isArray(parsed)) {
        productIds.value = parsed
      }
    } catch {
      productIds.value = []
    }
  }

  function setIds(ids: string[]): void {
    productIds.value = ids
    persistLocal()
  }

  function toggle(productId: string): boolean {
    const exists = productIds.value.includes(productId)
    if (exists) {
      productIds.value = productIds.value.filter((id) => id !== productId)
    } else {
      productIds.value.push(productId)
    }
    persistLocal()
    return !exists
  }

  return {
    productIds,
    count,
    isFavorite,
    loadLocal,
    setIds,
    toggle,
  }
})
