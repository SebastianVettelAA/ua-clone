export type Gender = 'men' | 'women' | 'kids' | 'unisex'

export type SportType =
  | 'training'
  | 'running'
  | 'basketball'
  | 'outdoor'
  | 'sportstyle'
  | 'golf'
  | 'football'

export interface ProductSize {
  label: string
  stock: number
}

export interface ProductVariant {
  id: string
  colorName: string
  colorHex: string
  imageUrl: string
  galleryUrls: string[]
  sizes: ProductSize[]
}

export interface Product {
  id: string
  sku: string
  name: string
  slug: string
  shortDescription: string
  description: string
  features: string[]
  price: number
  originalPrice: number | null
  discountPercent: number
  isOutlet: boolean
  isNew: boolean
  isFeatured: boolean
  gender: Gender
  sport: SportType
  categorySlug: string
  collectionSlug: string
  rating: number
  reviewCount: number
  variants: ProductVariant[]
  createdAt: string
}

export interface Category {
  id: string
  slug: string
  name: string
  gender: Gender | 'all'
  description: string
  imageUrl: string
  productCount: number
  sortOrder: number
}

export interface Collection {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  imageUrl: string
  productCount: number
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  discountText: string
  bannerImageUrl: string
  targetUrl: string
  active: boolean
  endsAt: string
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  ctaLabel: string
  ctaUrl: string
  imageUrl: string
  theme: 'dark' | 'light'
  placement: 'hero' | 'mid' | 'promo'
  sortOrder: number
}

export interface SearchSuggestion {
  type: 'product' | 'category' | 'collection'
  label: string
  url: string
  imageUrl?: string
  price?: number
}

export interface StoreLocation {
  id: string
  name: string
  city: string
  district: string
  address: string
  phone: string
  hours: string
  coordinates: {
    lat: number
    lng: number
  }
}

export type ProductSortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'rating-desc'

export interface ProductQueryParams {
  category?: string
  collection?: string
  gender?: Gender
  sport?: SportType
  outlet?: boolean
  search?: string
  minPrice?: number
  maxPrice?: number
  size?: string
  sort?: ProductSortOption
  page?: number
  limit?: number
}
