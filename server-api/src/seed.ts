import fs from 'node:fs'
import path from 'node:path'
import type {
  Banner,
  Campaign,
  Category,
  Collection,
  Gender,
  Product,
  ProductVariant,
  SportType,
  StoreLocation,
} from './types'

const DATA_DIR = path.resolve(__dirname, '../data')

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function makeImg(label: string, bg = '141414', fg = 'f3f4f6', size = '800x1000'): string {
  return `https://placehold.co/${size}/${bg}/${fg}?text=${encodeURIComponent(label)}`
}

function getLocalProductImage(categorySlug: string, productName: string): string {
  const name = productName.toLocaleLowerCase('tr-TR')
  if (categorySlug.includes('ayakkabi')) return '/images/products/ayakkabi.jpg'
  if (
    categorySlug === 'kadin-mont-ve-ceket' ||
    name.includes('mont') ||
    name.includes('ceket') ||
    name.includes('rüzgarlık') ||
    name.includes('windbreaker') ||
    name.includes('yelek')
  ) {
    return '/images/products/mont.jpg'
  }
  if (categorySlug === 'aksesuar-ve-canta') return '/images/products/canta.jpg'
  if (name.includes('şort') || name.includes('sort')) return '/images/products/sort.jpg'
  if (
    name.includes('pantolon') ||
    name.includes('jogger') ||
    name.includes('eşofman') ||
    name.includes('tayt') ||
    categorySlug.includes('alt')
  ) {
    return '/images/products/pantolon.jpg'
  }
  return '/images/products/tisort.jpg'
}

const categoriesRaw: Omit<Category, 'productCount'>[] = [
  {
    id: 'cat-1',
    slug: 'erkek-ayakkabi',
    name: 'Erkek Ayakkabı',
    gender: 'men',
    description: 'Koşu, antrenman ve günlük kullanım için yüksek performanslı erkek spor ayakkabılar.',
    imageUrl: '/images/products/ayakkabi.jpg',
    sortOrder: 1,
  },
  {
    id: 'cat-2',
    slug: 'kadin-ayakkabi',
    name: 'Kadın Ayakkabı',
    gender: 'women',
    description: 'Hafif ve destekleyici kadın koşu, stüdyo ve günlük spor ayakkabı modelleri.',
    imageUrl: '/images/products/ayakkabi.jpg',
    sortOrder: 2,
  },
  {
    id: 'cat-3',
    slug: 'cocuk-ayakkabi',
    name: 'Çocuk Ayakkabı',
    gender: 'kids',
    description: 'Okul, oyun ve spor için dayanıklı ve esnek çocuk ayakkabıları.',
    imageUrl: '/images/products/ayakkabi.jpg',
    sortOrder: 3,
  },
  {
    id: 'cat-4',
    slug: 'erkek-ust-giyim',
    name: 'Erkek Üst Giyim',
    gender: 'men',
    description: 'Ter tutmayan tişörtler, sweatshirtler ve performans üstleri.',
    imageUrl: '/images/products/tisort.jpg',
    sortOrder: 4,
  },
  {
    id: 'cat-5',
    slug: 'erkek-alt-giyim',
    name: 'Erkek Alt Giyim',
    gender: 'men',
    description: 'Antrenman şortları, eşofman altları ve koşu taytları.',
    imageUrl: '/images/products/pantolon.jpg',
    sortOrder: 5,
  },
  {
    id: 'cat-6',
    slug: 'kadin-ust-giyim',
    name: 'Kadın Üst Giyim',
    gender: 'women',
    description: 'Nefes alabilen spor üstleri, atletler ve kapüşonlu sweatshirtler.',
    imageUrl: '/images/products/tisort.jpg',
    sortOrder: 6,
  },
  {
    id: 'cat-7',
    slug: 'kadin-tayt-ve-alt',
    name: 'Kadın Tayt ve Alt',
    gender: 'women',
    description: 'Yüksek belli antrenman taytları, şortlar ve eşofman altları.',
    imageUrl: '/images/products/pantolon.jpg',
    sortOrder: 7,
  },
  {
    id: 'cat-8',
    slug: 'kadin-mont-ve-ceket',
    name: 'Kadın Mont ve Ceket',
    gender: 'women',
    description: 'Hafif rüzgarlıklar, yalıtımlı montlar ve günlük spor ceketler.',
    imageUrl: '/images/products/mont.jpg',
    sortOrder: 8,
  },
  {
    id: 'cat-9',
    slug: 'cocuk-giyim',
    name: 'Çocuk Giyim',
    gender: 'kids',
    description: 'Hareket özgürlüğü sunan çocuk tişört, şort ve eşofman takımları.',
    imageUrl: '/images/products/tisort.jpg',
    sortOrder: 9,
  },
  {
    id: 'cat-10',
    slug: 'aksesuar-ve-canta',
    name: 'Aksesuar ve Çanta',
    gender: 'unisex',
    description: 'Spor çantaları, sırt çantaları, şapkalar, çoraplar ve mataralar.',
    imageUrl: '/images/products/canta.jpg',
    sortOrder: 10,
  },
]

const collectionsRaw: Omit<Collection, 'productCount'>[] = [
  {
    id: 'col-1',
    slug: 'ua-hovr',
    name: 'UA HOVR',
    tagline: 'Sıfır Yerçekimi Hissi',
    description: 'Enerji geri dönüşü sağlayan yastıklama teknolojisiyle her adımda daha ileri.',
    imageUrl: makeImg('UA HOVR', '0a0a0a', 'ef4444', '900x600'),
  },
  {
    id: 'col-2',
    slug: 'ua-charged',
    name: 'UA Charged',
    tagline: 'Hızlı Tepki, Keskin Destek',
    description: 'Darbe emici orta taban ile koşu ve çok yönlü antrenmanlarda maksimum denge.',
    imageUrl: makeImg('UA Charged', '111827', '60a5fa', '900x600'),
  },
  {
    id: 'col-3',
    slug: 'heatgear',
    name: 'HeatGear',
    tagline: 'Serin, Kuru ve Hafif',
    description: 'Sıcak havalarda teri hızla dışarı atan nefes alabilir performans kumaşı.',
    imageUrl: makeImg('HeatGear', '1c1917', 'f59e0b', '900x600'),
  },
  {
    id: 'col-4',
    slug: 'coldgear',
    name: 'ColdGear',
    tagline: 'Soğukta Sıcak Kal',
    description: 'Vücut ısısını hapseden çift katmanlı iç yüzey ile kış antrenmanlarına hazır.',
    imageUrl: makeImg('ColdGear', '0f172a', '38bdf8', '900x600'),
  },
  {
    id: 'col-5',
    slug: 'project-rock',
    name: 'Project Rock',
    tagline: 'Sınırları Zorla',
    description: 'Ağır antrenmanlar için tasarlanmış dayanıklı ekipman ve tekstil koleksiyonu.',
    imageUrl: makeImg('Project Rock', '171717', 'fbbf24', '900x600'),
  },
  {
    id: 'col-6',
    slug: 'curry-brand',
    name: 'Curry Brand',
    tagline: 'Sahada Kontrol',
    description: 'Üstün zemin tutuşu ve çeviklik sunan basketbol ayakkabısı ve giyim serisi.',
    imageUrl: makeImg('Curry Brand', '1e1b4b', 'c4b5fd', '900x600'),
  },
  {
    id: 'col-7',
    slug: 'ua-flow',
    name: 'UA Flow',
    tagline: 'Hafiflik ve Zemin Tutuşu',
    description: 'Kauçuksuz tek parça taban teknolojisi ile rekor hafiflik ve hız.',
    imageUrl: makeImg('UA Flow', '14532d', '86efac', '900x600'),
  },
  {
    id: 'col-8',
    slug: 'unstoppable',
    name: 'Unstoppable',
    tagline: 'Günlük Performans',
    description: 'Dört yöne esneyen su itici dokuma kumaşlarla şehirden salona kesintisiz stil.',
    imageUrl: makeImg('Unstoppable', '27272a', 'f4f4f5', '900x600'),
  },
]

const palette = [
  { name: 'Siyah', hex: '111111', fg: 'f3f4f6' },
  { name: 'Beyaz', hex: 'e5e7eb', fg: '111111' },
  { name: 'Antrasit', hex: '374151', fg: 'f9fafb' },
  { name: 'Lacivert', hex: '1e3a8a', fg: 'ffffff' },
  { name: 'Kırmızı', hex: '991b1b', fg: 'ffffff' },
  { name: 'Zeytin Yeşili', hex: '365314', fg: 'f7fee7' },
]

const productNameTemplates: Record<string, string[]> = {
  'erkek-ayakkabi': ['Infinite Pro Koşu', 'Sonic 6 Koşu', 'Reign 6 Antrenman', 'Surge 4 Koşu', 'SlipSpeed Eğitim', 'Arc 96 Sportstyle', 'Lockdown 7 Basketbol', 'Assert 10 Koşu', 'Velociti Elite 2', 'Essential Günlük', 'Phantom 4 Koşu'],
  'kadin-ayakkabi': ['Infinite Pro Koşu', 'Sonic 6 Koşu', 'Charged Commit', 'Flow Velociti', 'Phantom 4', 'Assert 10 Koşu', 'Breathe Eğitim', 'Surge 4 Koşu', 'TriBase Reign', 'Moda Sportstyle', 'Escape 4 Koşu'],
  'cocuk-ayakkabi': ['Surge 4 AC', 'Assert 10 AC', 'Lockdown 7 GS', 'Rogue 4 Koşu', 'Flow Future X', 'BPS Pursuit 3', 'Scramjet 5', 'Essential GS', 'Charged Vantage', 'Playtime Spor'],
  'erkek-ust-giyim': ['Tech 2.0 Tişört', 'Compression Uzun Kollu', 'Rival Fleece Hoodie', 'Vanish Seamless Tişört', 'Unstoppable Ceket', 'Tech Polo', 'Woven Windbreaker', 'Sportstyle Logo Tişört', 'Meridian Yarım Fermuar', 'Heavyweight Atlet', 'Armour Fleece Sweat'],
  'erkek-alt-giyim': ['Woven Graphic Şort', 'Launch Run Şort', 'Rival Fleece Jogger', 'Unstoppable Pantolon', 'Compression Tayt', 'Tech Mesh Şort', 'Challenger Antrenman', 'Armour Fleece Pantolon', 'Speedpocket Tayt', 'Vanish 6" Şort', 'Sportstyle Jogger'],
  'kadin-ust-giyim': ['Tech Solid Tişört', 'Meridian Ceket', 'Rival Fleece Hoodie', 'Seamless Crop Top', 'Vanish Enerji Atlet', 'Compression Uzun Kollu', 'Unstoppable Dokuma Üst', 'HeatGear Atlet', 'Featherweight Sweat', 'Sportstyle Boxy Tişört', 'ColdGear Yarım Fermuar'],
  'kadin-tayt-ve-alt': ['Meridian Rib Tayt', 'Motion Yüksek Bel Tayt', 'HeatGear Bike Şort', 'Rival Fleece Jogger', 'Fly By Koşu Şortu', 'Unstoppable Pantolon', 'Vanish Seamless Tayt', 'Play Up Şort', 'ColdGear Kış Taytı', 'Meridian 7/8 Tayt', 'Sportstyle Eşofman'],
  'kadin-mont-ve-ceket': ['Storm Run Mont', 'Outrun Rüzgarlık Ceket', 'Unstoppable Dokuma Ceket', 'Insulated Yalıtımlı Mont', 'Featherweight Rüzgarlık', 'ColdGear Şişme Yelek', 'Meridian Antrenman Ceket', 'Forefront Yağmurluk Mont', 'Rival Fleece Fermuarlı Ceket', 'Motion Hafif Yelek'],
  'cocuk-giyim': ['Tech Big Logo Tişört', 'Rival Fleece Hoodie', 'Prototype 2.0 Şort', 'Armour Fleece Jogger', 'HeatGear Uzun Kollu', 'Match Play Polo', 'Motion Eşofman Takımı', 'Sportstyle Atlet', 'Unstoppable Ceket', 'Challenger Şort'],
  'aksesuar-ve-canta': ['Hustle 6.0 Sırt Çantası', 'Undeniable 5.0 Spor Çanta', 'Blitzing Şapka', 'Performance 3lü Çorap', 'Playmaker Matara 950ml', 'Contain Duo Çanta', 'Iso-Chill Şapka', 'No-Show Çorap 6lı', 'Crossbody Bel Çantası', 'Antrenman Eldiveni', 'Bileklik 2li'],
}

const sportsByCategory: Record<string, SportType[]> = {
  'erkek-ayakkabi': ['running', 'training', 'basketball', 'sportstyle'],
  'kadin-ayakkabi': ['running', 'training', 'sportstyle'],
  'cocuk-ayakkabi': ['running', 'basketball', 'sportstyle'],
  'erkek-ust-giyim': ['training', 'running', 'golf', 'football'],
  'erkek-alt-giyim': ['training', 'running', 'football', 'outdoor'],
  'kadin-ust-giyim': ['training', 'running', 'sportstyle', 'outdoor'],
  'kadin-tayt-ve-alt': ['training', 'running', 'sportstyle'],
  'kadin-mont-ve-ceket': ['outdoor', 'running', 'sportstyle'],
  'cocuk-giyim': ['training', 'football', 'basketball', 'sportstyle'],
  'aksesuar-ve-canta': ['training', 'running', 'outdoor', 'golf'],
}

const shoeSizes = ['39', '40', '41', '42', '43', '44', '45']
const kidsShoeSizes = ['32', '33', '34', '35', '36', '37', '38']
const apparelSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const oneSize = ['Tek Beden']

function getSizes(slug: string, seedIndex: number) {
  let labels = apparelSizes
  if (slug === 'erkek-ayakkabi' || slug === 'kadin-ayakkabi') {
    labels = shoeSizes
  } else if (slug === 'cocuk-ayakkabi') {
    labels = kidsShoeSizes
  } else if (slug === 'aksesuar-ve-canta') {
    labels = oneSize
  }
  return labels.map((label, i) => ({
    label,
    stock: (seedIndex + i * 3) % 11 === 0 ? 0 : 4 + ((seedIndex + i * 5) % 16),
  }))
}

const products: Product[] = []
let globalIdx = 1

for (const cat of categoriesRaw) {
  const names = productNameTemplates[cat.slug] ?? ['Performans Ürün']
  const sports = sportsByCategory[cat.slug] ?? ['training']

  for (let i = 0; i < names.length; i++) {
    const col = collectionsRaw[(globalIdx + i) % collectionsRaw.length]
    const sport = sports[i % sports.length]
    const gender: Gender = cat.gender === 'all' ? 'unisex' : cat.gender
    const isShoe = cat.slug.includes('ayakkabi')
    const basePrice = isShoe
      ? 2499 + ((globalIdx * 173) % 4500)
      : cat.slug === 'aksesuar-ve-canta'
        ? 449 + ((globalIdx * 97) % 1800)
        : 899 + ((globalIdx * 131) % 3200)
    const roundedBase = Math.round(basePrice / 10) * 10 - 1

    const isOutlet = globalIdx % 4 === 0
    const discountPercent = isOutlet ? [15, 20, 25, 30, 35][globalIdx % 5] : 0
    const price = isOutlet
      ? Math.round((roundedBase * (100 - discountPercent)) / 100)
      : roundedBase
    const originalPrice = isOutlet ? roundedBase : null

    const colorA = palette[globalIdx % palette.length]
    const colorB = palette[(globalIdx + 2) % palette.length]
    const fullName = `${col.name} ${names[i]}`
    const id = `prod-${String(globalIdx).padStart(3, '0')}`
    const slug = `${slugify(fullName)}-${globalIdx}`

    const localImg = getLocalProductImage(cat.slug, names[i])

    const variants: ProductVariant[] = [
      {
        id: `${id}-v1`,
        colorName: colorA.name,
        colorHex: `#${colorA.hex}`,
        imageUrl: localImg,
        galleryUrls: [localImg],
        sizes: getSizes(cat.slug, globalIdx),
      },
      {
        id: `${id}-v2`,
        colorName: colorB.name,
        colorHex: `#${colorB.hex}`,
        imageUrl: localImg,
        galleryUrls: [localImg],
        sizes: getSizes(cat.slug, globalIdx + 3),
      },
    ]

    const dayOffset = (globalIdx * 3) % 90
    const createdDate = new Date(Date.UTC(2026, 11, 18 - dayOffset))

    products.push({
      id,
      sku: `UA-${String(100000 + globalIdx * 13)}`,
      name: fullName,
      slug,
      shortDescription: `${col.tagline}. ${cat.name} kategorisinde yüksek performans ve konfor.`,
      description: `${fullName}, ${col.name} serisinin en yeni teknolojileriyle üretildi. Hafif yapısı, nefes alabilen dokusu ve dayanıklı formu sayesinde yoğun ${sport} seanslarında maksimum verim sağlar.`,
      features: [
        'Teri hızla uzaklaştıran ve çabuk kuruyan kumaş yapısı',
        'Hareket özgürlüğü sağlayan ergonomik kesim',
        `${col.name} koleksiyonuna özel yastıklama / doku teknolojisi`,
        'Koku önleyici teknoloji ile daha uzun süre ferahlık',
      ],
      price,
      originalPrice,
      discountPercent,
      isOutlet,
      isNew: globalIdx % 5 === 1,
      isFeatured: globalIdx % 6 === 2,
      gender,
      sport,
      categorySlug: cat.slug,
      collectionSlug: col.slug,
      rating: Number((3.8 + ((globalIdx * 7) % 13) * 0.1).toFixed(1)),
      reviewCount: 6 + ((globalIdx * 11) % 84),
      variants,
      createdAt: createdDate.toISOString(),
    })

    globalIdx++
  }
}

const categories: Category[] = categoriesRaw.map((cat) => ({
  ...cat,
  productCount: products.filter((p) => p.categorySlug === cat.slug).length,
}))

const collections: Collection[] = collectionsRaw.map((col) => ({
  ...col,
  productCount: products.filter((p) => p.collectionSlug === col.slug).length,
}))

const campaigns: Campaign[] = [
  {
    id: 'cmp-1',
    slug: 'kis-sezonu-outlet',
    title: 'Kış Sezonu Outlet',
    subtitle: 'Seçili performans giyim ve ayakkabı modellerinde büyük fırsat.',
    discountText: '%35’e Varan İndirim',
    bannerImageUrl: makeImg('KIS OUTLET %35 INDIRIM', '111111', 'ef4444', '1400x500'),
    targetUrl: '/outlet',
    active: true,
    endsAt: '2027-01-31T23:59:59Z',
  },
  {
    id: 'cmp-2',
    slug: 'hovr-kosu-festivali',
    title: 'UA HOVR Koşu Haftası',
    subtitle: 'Tüm HOVR koşu ayakkabılarında ekstra hızlı kargo.',
    discountText: 'Ücretsiz Ekspres Kargo',
    bannerImageUrl: makeImg('UA HOVR KOSU HAFTASI', '0f172a', '38bdf8', '1400x500'),
    targetUrl: '/collection/ua-hovr',
    active: true,
    endsAt: '2027-01-15T23:59:59Z',
  },
  {
    id: 'cmp-3',
    slug: 'project-rock-yeni-sezon',
    title: 'Project Rock Yeni Sezon',
    subtitle: 'Salondaki her tekrar için yenilenen koleksiyon.',
    discountText: 'Yeni Koleksiyon',
    bannerImageUrl: makeImg('PROJECT ROCK YENI SEZON', '171717', 'fbbf24', '1400x500'),
    targetUrl: '/collection/project-rock',
    active: true,
    endsAt: '2027-02-28T23:59:59Z',
  },
  {
    id: 'cmp-4',
    slug: 'kadin-tayt-set',
    title: 'Kadın Stüdyo Seçkisi',
    subtitle: 'Tayt ve hafif ceket kombinasyonlarında özel fiyatlar.',
    discountText: '%20 Avantaj',
    bannerImageUrl: makeImg('KADIN STUDYO SECKISI', '1e293b', 'f472b6', '1400x500'),
    targetUrl: '/category/kadin-tayt-ve-alt',
    active: true,
    endsAt: '2027-01-20T23:59:59Z',
  },
]

const banners: Banner[] = [
  {
    id: 'ban-1',
    title: 'SINIRLARINI YENİDEN ÇİZ',
    subtitle: 'UA HOVR Infinite Pro ile her kilometrede üstün enerji geri dönüşü.',
    ctaLabel: 'Koleksiyonu Keşfet',
    ctaUrl: '/collection/ua-hovr',
    imageUrl: makeImg('UA HOVR INFINITE PRO', '09090b', 'ffffff', '1600x700'),
    theme: 'dark',
    placement: 'hero',
    sortOrder: 1,
  },
  {
    id: 'ban-2',
    title: 'PROJECT ROCK: YENİ EKİPMAN',
    subtitle: 'Ağır antrenmanlar için tasarlanmış dayanıklı tekstil ve ayakkabı serisi.',
    ctaLabel: 'Alışverişe Başla',
    ctaUrl: '/collection/project-rock',
    imageUrl: makeImg('PROJECT ROCK ANTRENMAN', '18181b', 'fbbf24', '1600x700'),
    theme: 'dark',
    placement: 'hero',
    sortOrder: 2,
  },
  {
    id: 'ban-3',
    title: 'OUTLET FIRSATLARI',
    subtitle: 'Seçili ürünlerde %35’e varan indirimleri kaçırma.',
    ctaLabel: 'Outlet’i İncele',
    ctaUrl: '/outlet',
    imageUrl: makeImg('OUTLET %35 INDIRIM', '991b1b', 'ffffff', '1600x700'),
    theme: 'dark',
    placement: 'hero',
    sortOrder: 3,
  },
  {
    id: 'ban-4',
    title: 'KADIN MERIDIAN SERİSİ',
    subtitle: 'Yumuşak doku, ter tutmayan yapı ve yüksek destek.',
    ctaLabel: 'Kadın Koleksiyonu',
    ctaUrl: '/category/kadin-tayt-ve-alt',
    imageUrl: makeImg('KADIN MERIDIAN SERISI', '1e293b', 'f8fafc', '1400x520'),
    theme: 'dark',
    placement: 'mid',
    sortOrder: 1,
  },
  {
    id: 'ban-5',
    title: 'TÜM SİPARİŞLERDE ÜCRETSİZ İADE',
    subtitle: '14 gün içinde koşulsuz kolay iade ve değişim imkanı.',
    ctaLabel: 'Koşulları Gör',
    ctaUrl: '/returns',
    imageUrl: makeImg('UCRETSIZ IADE & DEGISIM', 'f3f4f6', '111111', '1400x320'),
    theme: 'light',
    placement: 'promo',
    sortOrder: 1,
  },
]

const stores: StoreLocation[] = [
  {
    id: 'store-1',
    name: 'UA Klon İstinyePark',
    city: 'İstanbul',
    district: 'Sarıyer',
    address: 'Pınar Mah. Katar Cad. No:11, Kat:1',
    phone: '0212 555 01 01',
    hours: '10:00 - 22:00',
    coordinates: { lat: 41.1107, lng: 29.0333 },
  },
  {
    id: 'store-2',
    name: 'UA Klon Zorlu Center',
    city: 'İstanbul',
    district: 'Beşiktaş',
    address: 'Levazım Mah. Koru Sok. No:2, Köprü Katı',
    phone: '0212 555 01 02',
    hours: '10:00 - 22:00',
    coordinates: { lat: 41.0668, lng: 29.0176 },
  },
  {
    id: 'store-3',
    name: 'UA Klon Bursa Korupark',
    city: 'Bursa',
    district: 'Osmangazi',
    address: 'Adnan Menderes Mah. Mudanya Yolu No:2',
    phone: '0224 555 01 03',
    hours: '10:00 - 22:00',
    coordinates: { lat: 40.2584, lng: 28.9839 },
  },
  {
    id: 'store-4',
    name: 'UA Klon Ankara Panora',
    city: 'Ankara',
    district: 'Çankaya',
    address: 'Oran Mah. Turan Güneş Bulv. No:182',
    phone: '0312 555 01 04',
    hours: '10:00 - 22:00',
    coordinates: { lat: 39.8495, lng: 32.8315 },
  },
  {
    id: 'store-5',
    name: 'UA Klon İzmir İstinyePark',
    city: 'İzmir',
    district: 'Balçova',
    address: 'Bahçelerarası Mah. Şehit Binbaşı Ali Resmi Tufan Cad.',
    phone: '0232 555 01 05',
    hours: '10:00 - 22:00',
    coordinates: { lat: 38.3992, lng: 27.0715 },
  },
  {
    id: 'store-6',
    name: 'UA Klon Antalya TerraCity',
    city: 'Antalya',
    district: 'Muratpaşa',
    address: 'Fener Mah. Tekelioğlu Cad. No:55',
    phone: '0242 555 01 06',
    hours: '10:00 - 22:00',
    coordinates: { lat: 36.8529, lng: 30.7568 },
  },
]

fs.mkdirSync(DATA_DIR, { recursive: true })

const files: Array<[string, unknown]> = [
  ['products.json', products],
  ['categories.json', categories],
  ['collections.json', collections],
  ['campaigns.json', campaigns],
  ['banners.json', banners],
  ['stores.json', stores],
]

for (const [filename, content] of files) {
  fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(content, null, 2), 'utf-8')
}

console.log(
  `Veriler olusturuldu: ${products.length} urun, ${categories.length} kategori, ${collections.length} koleksiyon, ${campaigns.length} kampanya, ${banners.length} banner, ${stores.length} magaza.`
)
