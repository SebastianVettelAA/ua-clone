import { defineStore } from 'pinia'
import type { Banner, Campaign, Category, Collection } from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const collections = ref<Collection[]>([])
  const campaigns = ref<Campaign[]>([])
  const banners = ref<Banner[]>([])
  const loaded = ref(false)

  function setCatalog(data: {
    categories: Category[]
    collections: Collection[]
    campaigns: Campaign[]
    banners: Banner[]
  }): void {
    categories.value = data.categories
    collections.value = data.collections
    campaigns.value = data.campaigns
    banners.value = data.banners
    loaded.value = true
  }

  function getCategoryBySlug(slug: string): Category | undefined {
    return categories.value.find((c) => c.slug === slug)
  }

  function getCollectionBySlug(slug: string): Collection | undefined {
    return collections.value.find((c) => c.slug === slug)
  }

  return {
    categories,
    collections,
    campaigns,
    banners,
    loaded,
    setCatalog,
    getCategoryBySlug,
    getCollectionBySlug,
  }
})
