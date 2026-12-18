import express, { type Request, type Response } from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import type {
  ApiResponse,
  Banner,
  Campaign,
  Category,
  Collection,
  PaginatedResponse,
  Product,
  SearchSuggestion,
  StoreLocation,
} from './types'

const app = express()
const PORT = Number(process.env.API_PORT || 3001)
const DATA_DIR = path.resolve(__dirname, '../data')

app.use(cors())
app.use(express.json())

function readJson<T>(filename: string): T {
  const filePath = path.join(DATA_DIR, filename)
  const raw = fs.readFileSync(filePath, 'utf-8')
  return JSON.parse(raw) as T
}

function sendError(res: Response, status: number, code: string, message: string): void {
  const payload: ApiResponse<null> = {
    success: false,
    data: null,
    error: { code, message },
  }
  res.status(status).json(payload)
}

function getParam(value: unknown): string {
  if (typeof value === 'string') return value.trim()
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0].trim()
  return ''
}

function getPositiveInt(value: unknown, fallback: number): number {
  const parsed = Number.parseInt(getParam(value), 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
}

// 1. Sağlık kontrolü
app.get('/api/health', (_req: Request, res: Response) => {
  const payload: ApiResponse<{ status: string; timestamp: string }> = {
    success: true,
    data: {
      status: 'ok',
      timestamp: new Date().toISOString(),
    },
  }
  res.json(payload)
})

// 2. Ürün listesi (filtreleme + sıralama + sayfalama + arama)
app.get('/api/products', (req: Request, res: Response) => {
  try {
    let items = readJson<Product[]>('products.json')

    const category = getParam(req.query.category)
    const collection = getParam(req.query.collection)
    const gender = getParam(req.query.gender)
    const sport = getParam(req.query.sport)
    const outlet = getParam(req.query.outlet)
    const search = getParam(req.query.search).toLocaleLowerCase('tr-TR')
    const size = getParam(req.query.size)
    const sort = getParam(req.query.sort) || 'featured'
    const minPriceRaw = Number(getParam(req.query.minPrice))
    const maxPriceRaw = Number(getParam(req.query.maxPrice))

    if (category) {
      items = items.filter((p) => p.categorySlug === category)
    }
    if (collection) {
      items = items.filter((p) => p.collectionSlug === collection)
    }
    if (gender) {
      items = items.filter((p) => p.gender === gender || p.gender === 'unisex')
    }
    if (sport) {
      items = items.filter((p) => p.sport === sport)
    }
    if (outlet === 'true') {
      items = items.filter((p) => p.isOutlet)
    }
    if (search) {
      items = items.filter(
        (p) =>
          p.name.toLocaleLowerCase('tr-TR').includes(search) ||
          p.shortDescription.toLocaleLowerCase('tr-TR').includes(search) ||
          p.categorySlug.includes(search) ||
          p.collectionSlug.includes(search)
      )
    }
    if (size) {
      items = items.filter((p) =>
        p.variants.some((v) => v.sizes.some((s) => s.label === size && s.stock > 0))
      )
    }
    if (Number.isFinite(minPriceRaw) && minPriceRaw > 0) {
      items = items.filter((p) => p.price >= minPriceRaw)
    }
    if (Number.isFinite(maxPriceRaw) && maxPriceRaw > 0) {
      items = items.filter((p) => p.price <= maxPriceRaw)
    }

    switch (sort) {
      case 'price-asc':
        items.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        items.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        items.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
        break
      case 'rating-desc':
        items.sort((a, b) => b.rating - a.rating)
        break
      default:
        items.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating)
    }

    const page = getPositiveInt(req.query.page, 1)
    const limit = Math.min(getPositiveInt(req.query.limit, 12), 50)
    const total = items.length
    const totalPages = Math.max(1, Math.ceil(total / limit))
    const safePage = Math.min(page, totalPages)
    const start = (safePage - 1) * limit
    const paginated = items.slice(start, start + limit)

    const response: PaginatedResponse<Product> = {
      success: true,
      data: paginated,
      meta: {
        page: safePage,
        limit,
        total,
        totalPages,
        hasNext: safePage < totalPages,
        hasPrev: safePage > 1,
      },
    }
    res.json(response)
  } catch {
    sendError(res, 500, 'PRODUCTS_READ_ERROR', 'Ürün listesi okunurken bir hata oluştu.')
  }
})

// 3. Öne çıkan ürünler
app.get('/api/products/featured', (req: Request, res: Response) => {
  try {
    const limit = Math.min(getPositiveInt(req.query.limit, 8), 24)
    const items = readJson<Product[]>('products.json').filter((p) => p.isFeatured).slice(0, limit)
    const payload: ApiResponse<Product[]> = { success: true, data: items }
    res.json(payload)
  } catch {
    sendError(res, 500, 'FEATURED_ERROR', 'Öne çıkan ürünler yüklenemedi.')
  }
})

// 4. Yeni gelen ürünler
app.get('/api/products/new', (req: Request, res: Response) => {
  try {
    const limit = Math.min(getPositiveInt(req.query.limit, 8), 24)
    const items = readJson<Product[]>('products.json')
      .filter((p) => p.isNew)
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
      .slice(0, limit)
    const payload: ApiResponse<Product[]> = { success: true, data: items }
    res.json(payload)
  } catch {
    sendError(res, 500, 'NEW_PRODUCTS_ERROR', 'Yeni ürünler yüklenemedi.')
  }
})

// 5. Ürün detayı (id veya slug)
app.get('/api/products/:id', (req: Request, res: Response) => {
  try {
    const key = getParam(req.params.id)
    const product = readJson<Product[]>('products.json').find(
      (p) => p.id === key || p.slug === key
    )
    if (!product) {
      sendError(res, 404, 'PRODUCT_NOT_FOUND', 'Aranan ürün bulunamadı.')
      return
    }
    const payload: ApiResponse<Product> = { success: true, data: product }
    res.json(payload)
  } catch {
    sendError(res, 500, 'PRODUCT_DETAIL_ERROR', 'Ürün detayı okunamadı.')
  }
})

// 6. Benzer ürünler
app.get('/api/products/:id/related', (req: Request, res: Response) => {
  try {
    const key = getParam(req.params.id)
    const limit = Math.min(getPositiveInt(req.query.limit, 4), 12)
    const products = readJson<Product[]>('products.json')
    const current = products.find((p) => p.id === key || p.slug === key)
    if (!current) {
      sendError(res, 404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı.')
      return
    }
    const related = products
      .filter(
        (p) =>
          p.id !== current.id &&
          (p.categorySlug === current.categorySlug || p.collectionSlug === current.collectionSlug)
      )
      .slice(0, limit)
    const payload: ApiResponse<Product[]> = { success: true, data: related }
    res.json(payload)
  } catch {
    sendError(res, 500, 'RELATED_ERROR', 'Benzer ürünler yüklenemedi.')
  }
})

// 7. Kategoriler
app.get('/api/categories', (req: Request, res: Response) => {
  try {
    let categories = readJson<Category[]>('categories.json')
    const gender = getParam(req.query.gender)
    if (gender) {
      categories = categories.filter((c) => c.gender === gender || c.gender === 'unisex' || c.gender === 'all')
    }
    categories.sort((a, b) => a.sortOrder - b.sortOrder)
    const payload: ApiResponse<Category[]> = { success: true, data: categories }
    res.json(payload)
  } catch {
    sendError(res, 500, 'CATEGORIES_ERROR', 'Kategoriler okunamadı.')
  }
})

// 8. Tek kategori detayı
app.get('/api/categories/:slug', (req: Request, res: Response) => {
  try {
    const slug = getParam(req.params.slug)
    const category = readJson<Category[]>('categories.json').find((c) => c.slug === slug)
    if (!category) {
      sendError(res, 404, 'CATEGORY_NOT_FOUND', 'Kategori bulunamadı.')
      return
    }
    const payload: ApiResponse<Category> = { success: true, data: category }
    res.json(payload)
  } catch {
    sendError(res, 500, 'CATEGORY_DETAIL_ERROR', 'Kategori detayı okunamadı.')
  }
})

// 9. Alt seriler / markalar
app.get('/api/collections', (_req: Request, res: Response) => {
  try {
    const collections = readJson<Collection[]>('collections.json')
    const payload: ApiResponse<Collection[]> = { success: true, data: collections }
    res.json(payload)
  } catch {
    sendError(res, 500, 'COLLECTIONS_ERROR', 'Koleksiyonlar okunamadı.')
  }
})

// 10. Tek koleksiyon detayı
app.get('/api/collections/:slug', (req: Request, res: Response) => {
  try {
    const slug = getParam(req.params.slug)
    const collection = readJson<Collection[]>('collections.json').find((c) => c.slug === slug)
    if (!collection) {
      sendError(res, 404, 'COLLECTION_NOT_FOUND', 'Koleksiyon bulunamadı.')
      return
    }
    const payload: ApiResponse<Collection> = { success: true, data: collection }
    res.json(payload)
  } catch {
    sendError(res, 500, 'COLLECTION_DETAIL_ERROR', 'Koleksiyon detayı okunamadı.')
  }
})

// 11. Kampanyalar (filtreleme destekli)
app.get('/api/campaigns', (req: Request, res: Response) => {
  try {
    let campaigns = readJson<Campaign[]>('campaigns.json')
    const activeOnly = getParam(req.query.active)
    if (activeOnly === 'true') {
      campaigns = campaigns.filter((c) => c.active)
    }
    const payload: ApiResponse<Campaign[]> = { success: true, data: campaigns }
    res.json(payload)
  } catch {
    sendError(res, 500, 'CAMPAIGNS_ERROR', 'Kampanyalar okunamadı.')
  }
})

// 12. Bannerlar (yerleşim filtresi destekli)
app.get('/api/banners', (req: Request, res: Response) => {
  try {
    let banners = readJson<Banner[]>('banners.json')
    const placement = getParam(req.query.placement)
    if (placement) {
      banners = banners.filter((b) => b.placement === placement)
    }
    banners.sort((a, b) => a.sortOrder - b.sortOrder)
    const payload: ApiResponse<Banner[]> = { success: true, data: banners }
    res.json(payload)
  } catch {
    sendError(res, 500, 'BANNERS_ERROR', 'Banner verileri okunamadı.')
  }
})

// 13. Arama önerileri
app.get('/api/search/suggestions', (req: Request, res: Response) => {
  try {
    const query = getParam(req.query.q).toLocaleLowerCase('tr-TR')
    if (query.length < 2) {
      const empty: ApiResponse<SearchSuggestion[]> = { success: true, data: [] }
      res.json(empty)
      return
    }

    const categories = readJson<Category[]>('categories.json')
    const collections = readJson<Collection[]>('collections.json')
    const products = readJson<Product[]>('products.json')

    const suggestions: SearchSuggestion[] = [
      ...categories
        .filter((c) => c.name.toLocaleLowerCase('tr-TR').includes(query))
        .slice(0, 2)
        .map<SearchSuggestion>((c) => ({
          type: 'category',
          label: c.name,
          url: `/category/${c.slug}`,
        })),
      ...collections
        .filter((c) => c.name.toLocaleLowerCase('tr-TR').includes(query))
        .slice(0, 2)
        .map<SearchSuggestion>((c) => ({
          type: 'collection',
          label: c.name,
          url: `/collection/${c.slug}`,
        })),
      ...products
        .filter((p) => p.name.toLocaleLowerCase('tr-TR').includes(query))
        .slice(0, 5)
        .map<SearchSuggestion>((p) => ({
          type: 'product',
          label: p.name,
          url: `/product/${p.slug}`,
          imageUrl: p.variants[0]?.imageUrl,
          price: p.price,
        })),
    ]

    const payload: ApiResponse<SearchSuggestion[]> = { success: true, data: suggestions }
    res.json(payload)
  } catch {
    sendError(res, 500, 'SUGGESTIONS_ERROR', 'Arama önerileri oluşturulamadı.')
  }
})

// 14. Mağaza konumları (şehir filtresi destekli)
app.get('/api/stores', (req: Request, res: Response) => {
  try {
    let stores = readJson<StoreLocation[]>('stores.json')
    const city = getParam(req.query.city).toLocaleLowerCase('tr-TR')
    if (city) {
      stores = stores.filter((s) => s.city.toLocaleLowerCase('tr-TR').includes(city))
    }
    const payload: ApiResponse<StoreLocation[]> = { success: true, data: stores }
    res.json(payload)
  } catch {
    sendError(res, 500, 'STORES_ERROR', 'Mağaza bilgileri okunamadı.')
  }
})

// Bilinmeyen rota (Express 5 uyumlu 404 yakalayıcı)
app.use((_req: Request, res: Response) => {
  sendError(res, 404, 'ROUTE_NOT_FOUND', 'İstenen API ucu bulunamadı.')
})

app.listen(PORT, () => {
  console.log(`Express API calisiyor: http://localhost:${PORT}/api`)
})
