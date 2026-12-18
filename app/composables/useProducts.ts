import type {
  ApiResponse,
  Banner,
  Campaign,
  Category,
  Collection,
  PaginatedResponse,
  Product,
  ProductQueryParams,
  SearchSuggestion,
  StoreLocation,
} from '~/types'

export function useProducts() {
  const config = useRuntimeConfig()
  const baseUrl = config.public.apiBase

  function buildQuery(params: ProductQueryParams): Record<string, string> {
    const query: Record<string, string> = {}
    if (params.category) query.category = params.category
    if (params.collection) query.collection = params.collection
    if (params.gender) query.gender = params.gender
    if (params.sport) query.sport = params.sport
    if (params.outlet) query.outlet = 'true'
    if (params.search) query.search = params.search
    if (params.size) query.size = params.size
    if (params.sort) query.sort = params.sort
    if (params.minPrice && params.minPrice > 0) query.minPrice = String(params.minPrice)
    if (params.maxPrice && params.maxPrice > 0) query.maxPrice = String(params.maxPrice)
    if (params.page && params.page > 0) query.page = String(params.page)
    if (params.limit && params.limit > 0) query.limit = String(params.limit)
    return query
  }

  async function fetchProducts(params: ProductQueryParams = {}): Promise<PaginatedResponse<Product>> {
    return await $fetch<PaginatedResponse<Product>>(`${baseUrl}/products`, {
      query: buildQuery(params),
    })
  }

  async function fetchFeaturedProducts(limit = 8): Promise<Product[]> {
    const res = await $fetch<ApiResponse<Product[]>>(`${baseUrl}/products/featured`, {
      query: { limit: String(limit) },
    })
    return res.data
  }

  async function fetchNewProducts(limit = 8): Promise<Product[]> {
    const res = await $fetch<ApiResponse<Product[]>>(`${baseUrl}/products/new`, {
      query: { limit: String(limit) },
    })
    return res.data
  }

  async function fetchProductById(idOrSlug: string): Promise<Product> {
    const res = await $fetch<ApiResponse<Product>>(`${baseUrl}/products/${encodeURIComponent(idOrSlug)}`)
    return res.data
  }

  async function fetchRelatedProducts(idOrSlug: string, limit = 4): Promise<Product[]> {
    const res = await $fetch<ApiResponse<Product[]>>(
      `${baseUrl}/products/${encodeURIComponent(idOrSlug)}/related`,
      { query: { limit: String(limit) } }
    )
    return res.data
  }

  async function fetchCategories(): Promise<Category[]> {
    const res = await $fetch<ApiResponse<Category[]>>(`${baseUrl}/categories`)
    return res.data
  }

  async function fetchCategoryBySlug(slug: string): Promise<Category> {
    const res = await $fetch<ApiResponse<Category>>(`${baseUrl}/categories/${encodeURIComponent(slug)}`)
    return res.data
  }

  async function fetchCollections(): Promise<Collection[]> {
    const res = await $fetch<ApiResponse<Collection[]>>(`${baseUrl}/collections`)
    return res.data
  }

  async function fetchCollectionBySlug(slug: string): Promise<Collection> {
    const res = await $fetch<ApiResponse<Collection>>(`${baseUrl}/collections/${encodeURIComponent(slug)}`)
    return res.data
  }

  async function fetchCampaigns(activeOnly = true): Promise<Campaign[]> {
    const res = await $fetch<ApiResponse<Campaign[]>>(`${baseUrl}/campaigns`, {
      query: activeOnly ? { active: 'true' } : undefined,
    })
    return res.data
  }

  async function fetchBanners(placement?: 'hero' | 'mid' | 'promo'): Promise<Banner[]> {
    const res = await $fetch<ApiResponse<Banner[]>>(`${baseUrl}/banners`, {
      query: placement ? { placement } : undefined,
    })
    return res.data
  }

  async function fetchSearchSuggestions(q: string): Promise<SearchSuggestion[]> {
    if (q.trim().length < 2) return []
    const res = await $fetch<ApiResponse<SearchSuggestion[]>>(`${baseUrl}/search/suggestions`, {
      query: { q },
    })
    return res.data
  }

  async function fetchStores(city?: string): Promise<StoreLocation[]> {
    const res = await $fetch<ApiResponse<StoreLocation[]>>(`${baseUrl}/stores`, {
      query: city ? { city } : undefined,
    })
    return res.data
  }

  return {
    fetchProducts,
    fetchFeaturedProducts,
    fetchNewProducts,
    fetchProductById,
    fetchRelatedProducts,
    fetchCategories,
    fetchCategoryBySlug,
    fetchCollections,
    fetchCollectionBySlug,
    fetchCampaigns,
    fetchBanners,
    fetchSearchSuggestions,
    fetchStores,
  }
}
