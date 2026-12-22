import type { Gender, SportType } from '~/types'

export interface SidebarCategoryLink {
  label: string
  to: string
  query?: string
}

export interface CategoryBreadcrumbItem {
  label: string
  to?: string
}

export interface CategoryContext {
  title: string
  description: string
  parentSlug: string | null
  genderFilter?: Gender
  sportFilter?: SportType
  breadcrumbs: CategoryBreadcrumbItem[]
  sidebarHeading: string
  sidebarHeadingTo?: string
  sidebarLinks: SidebarCategoryLink[]
}

const MEN_CHILDREN: SidebarCategoryLink[] = [
  { label: 'Üst Giyim', to: '/category/erkek-ust-giyim' },
  { label: 'Alt Giyim', to: '/category/erkek-alt-giyim' },
  { label: 'Ayakkabı', to: '/category/erkek-ayakkabi' },
  { label: 'Aksesuar', to: '/category/aksesuar-ve-canta' },
  { label: 'Spor', to: '/search?gender=men&sport=running' },
  { label: 'Koleksiyon', to: '/collection/ua-hovr' },
]

const WOMEN_CHILDREN: SidebarCategoryLink[] = [
  { label: 'Üst Giyim', to: '/category/kadin-ust-giyim' },
  { label: 'Tayt ve Alt', to: '/category/kadin-tayt-ve-alt' },
  { label: 'Mont ve Ceket', to: '/category/kadin-mont-ve-ceket' },
  { label: 'Ayakkabı', to: '/category/kadin-ayakkabi' },
  { label: 'Aksesuar', to: '/category/aksesuar-ve-canta' },
  { label: 'Koleksiyon', to: '/collection/ua-flow' },
]

const KIDS_CHILDREN: SidebarCategoryLink[] = [
  { label: 'Giyim', to: '/category/cocuk-giyim' },
  { label: 'Ayakkabı', to: '/category/cocuk-ayakkabi' },
  { label: 'Aksesuar', to: '/category/aksesuar-ve-canta' },
  { label: 'Koleksiyon', to: '/collection/heatgear' },
]

const CATEGORY_MAP: Record<string, CategoryContext> = {
  erkek: {
    title: 'Erkek',
    description: 'Erkek üst giyim, alt giyim, ayakkabı ve performans aksesuarları.',
    parentSlug: null,
    genderFilter: 'men',
    breadcrumbs: [{ label: 'Erkek' }],
    sidebarHeading: 'Erkek',
    sidebarHeadingTo: '/category/erkek',
    sidebarLinks: MEN_CHILDREN,
  },
  kadin: {
    title: 'Kadın',
    description: 'Kadın üst giyim, tayt, mont ve ceket, ayakkabı ve aksesuarları.',
    parentSlug: null,
    genderFilter: 'women',
    breadcrumbs: [{ label: 'Kadın' }],
    sidebarHeading: 'Kadın',
    sidebarHeadingTo: '/category/kadin',
    sidebarLinks: WOMEN_CHILDREN,
  },
  cocuk: {
    title: 'Çocuk',
    description: 'Çocuk spor giyim, ayakkabı ve okul/oyun aksesuarları.',
    parentSlug: null,
    genderFilter: 'kids',
    breadcrumbs: [{ label: 'Çocuk' }],
    sidebarHeading: 'Çocuk',
    sidebarHeadingTo: '/category/cocuk',
    sidebarLinks: KIDS_CHILDREN,
  },
  'erkek-ust-giyim': {
    title: 'Erkek Üst Giyim',
    description: 'Ter tutmayan tişörtler, sweatshirtler ve performans üstleri.',
    parentSlug: 'erkek',
    breadcrumbs: [
      { label: 'Erkek', to: '/category/erkek' },
      { label: 'Üst Giyim' },
    ],
    sidebarHeading: 'Üst Giyim',
    sidebarHeadingTo: '/category/erkek-ust-giyim',
    sidebarLinks: [
      { label: 'Tişörtler', to: '/category/erkek-ust-giyim?search=Tişört', query: 'Tişört' },
      { label: 'Sweat ve Kapüşonlular', to: '/category/erkek-ust-giyim?search=Sweat', query: 'Sweat' },
      { label: 'Atletler', to: '/category/erkek-ust-giyim?search=Atlet', query: 'Atlet' },
    ],
  },
  'erkek-alt-giyim': {
    title: 'Erkek Alt Giyim',
    description: 'Antrenman şortları, eşofman altları ve koşu taytları.',
    parentSlug: 'erkek',
    breadcrumbs: [
      { label: 'Erkek', to: '/category/erkek' },
      { label: 'Alt Giyim' },
    ],
    sidebarHeading: 'Alt Giyim',
    sidebarHeadingTo: '/category/erkek-alt-giyim',
    sidebarLinks: [
      { label: 'Jogger Eşofman Altları', to: '/category/erkek-alt-giyim?search=Jogger', query: 'Jogger' },
      { label: 'Pantolonlar', to: '/category/erkek-alt-giyim?search=Pantolon', query: 'Pantolon' },
      { label: 'Taytlar', to: '/category/erkek-alt-giyim?search=Tayt', query: 'Tayt' },
      { label: 'Şortlar', to: '/category/erkek-alt-giyim?search=Şort', query: 'Şort' },
    ],
  },
  'erkek-ayakkabi': {
    title: 'Erkek Ayakkabı',
    description: 'Koşu, antrenman ve günlük kullanım için erkek spor ayakkabılar.',
    parentSlug: 'erkek',
    breadcrumbs: [
      { label: 'Erkek', to: '/category/erkek' },
      { label: 'Ayakkabı' },
    ],
    sidebarHeading: 'Ayakkabı',
    sidebarHeadingTo: '/category/erkek-ayakkabi',
    sidebarLinks: [
      { label: 'Koşu', to: '/category/erkek-ayakkabi?sport=running' },
      { label: 'Antrenman', to: '/category/erkek-ayakkabi?sport=training' },
      { label: 'Günlük', to: '/category/erkek-ayakkabi?sport=sportstyle' },
    ],
  },
  'kadin-ust-giyim': {
    title: 'Kadın Üst Giyim',
    description: 'Nefes alabilen spor üstleri, atletler ve kapüşonlu sweatshirtler.',
    parentSlug: 'kadin',
    breadcrumbs: [
      { label: 'Kadın', to: '/category/kadin' },
      { label: 'Üst Giyim' },
    ],
    sidebarHeading: 'Üst Giyim',
    sidebarHeadingTo: '/category/kadin-ust-giyim',
    sidebarLinks: [
      { label: 'Tişörtler', to: '/category/kadin-ust-giyim?search=Tişört', query: 'Tişört' },
      { label: 'Sweat ve Kapüşonlular', to: '/category/kadin-ust-giyim?search=Sweat', query: 'Sweat' },
      { label: 'Atletler', to: '/category/kadin-ust-giyim?search=Atlet', query: 'Atlet' },
    ],
  },
  'kadin-tayt-ve-alt': {
    title: 'Kadın Tayt ve Alt',
    description: 'Yüksek belli antrenman taytları, şortlar ve eşofman altları.',
    parentSlug: 'kadin',
    breadcrumbs: [
      { label: 'Kadın', to: '/category/kadin' },
      { label: 'Tayt ve Alt' },
    ],
    sidebarHeading: 'Tayt ve Alt',
    sidebarHeadingTo: '/category/kadin-tayt-ve-alt',
    sidebarLinks: [
      { label: 'Taytlar', to: '/category/kadin-tayt-ve-alt?search=Tayt', query: 'Tayt' },
      { label: 'Şortlar', to: '/category/kadin-tayt-ve-alt?search=Şort', query: 'Şort' },
      { label: 'Eşofman Altları', to: '/category/kadin-tayt-ve-alt?search=Eşofman', query: 'Eşofman' },
    ],
  },
  'kadin-mont-ve-ceket': {
    title: 'Kadın Mont ve Ceket',
    description: 'Hafif rüzgarlıklar, yalıtımlı montlar ve günlük spor ceketler.',
    parentSlug: 'kadin',
    breadcrumbs: [
      { label: 'Kadın', to: '/category/kadin' },
      { label: 'Mont ve Ceket' },
    ],
    sidebarHeading: 'Mont ve Ceket',
    sidebarHeadingTo: '/category/kadin-mont-ve-ceket',
    sidebarLinks: [
      { label: 'Montlar', to: '/category/kadin-mont-ve-ceket?search=Mont', query: 'Mont' },
      { label: 'Ceketler', to: '/category/kadin-mont-ve-ceket?search=Ceket', query: 'Ceket' },
      { label: 'Yelekler', to: '/category/kadin-mont-ve-ceket?search=Yelek', query: 'Yelek' },
    ],
  },
  'kadin-ayakkabi': {
    title: 'Kadın Ayakkabı',
    description: 'Hafif ve destekleyici kadın koşu, stüdyo ve günlük ayakkabılar.',
    parentSlug: 'kadin',
    breadcrumbs: [
      { label: 'Kadın', to: '/category/kadin' },
      { label: 'Ayakkabı' },
    ],
    sidebarHeading: 'Ayakkabı',
    sidebarHeadingTo: '/category/kadin-ayakkabi',
    sidebarLinks: [
      { label: 'Koşu', to: '/category/kadin-ayakkabi?sport=running' },
      { label: 'Antrenman', to: '/category/kadin-ayakkabi?sport=training' },
      { label: 'Günlük', to: '/category/kadin-ayakkabi?sport=sportstyle' },
    ],
  },
  'cocuk-giyim': {
    title: 'Çocuk Giyim',
    description: 'Hareket özgürlüğü sunan çocuk tişört, şort ve eşofman takımları.',
    parentSlug: 'cocuk',
    breadcrumbs: [
      { label: 'Çocuk', to: '/category/cocuk' },
      { label: 'Giyim' },
    ],
    sidebarHeading: 'Giyim',
    sidebarHeadingTo: '/category/cocuk-giyim',
    sidebarLinks: [
      { label: 'Tişörtler', to: '/category/cocuk-giyim?search=Tişört', query: 'Tişört' },
      { label: 'Şortlar', to: '/category/cocuk-giyim?search=Şort', query: 'Şort' },
      { label: 'Eşofman', to: '/category/cocuk-giyim?search=Eşofman', query: 'Eşofman' },
    ],
  },
  'cocuk-ayakkabi': {
    title: 'Çocuk Ayakkabı',
    description: 'Okul, oyun ve spor için dayanıklı ve esnek çocuk ayakkabıları.',
    parentSlug: 'cocuk',
    breadcrumbs: [
      { label: 'Çocuk', to: '/category/cocuk' },
      { label: 'Ayakkabı' },
    ],
    sidebarHeading: 'Ayakkabı',
    sidebarHeadingTo: '/category/cocuk-ayakkabi',
    sidebarLinks: [
      { label: 'Koşu', to: '/category/cocuk-ayakkabi?sport=running' },
      { label: 'Basketbol', to: '/category/cocuk-ayakkabi?sport=basketball' },
      { label: 'Günlük', to: '/category/cocuk-ayakkabi?sport=sportstyle' },
    ],
  },
  'aksesuar-ve-canta': {
    title: 'Aksesuar ve Çanta',
    description: 'Spor çantaları, sırt çantaları, şapkalar, çoraplar ve mataralar.',
    parentSlug: null,
    breadcrumbs: [{ label: 'Aksesuar ve Çanta' }],
    sidebarHeading: 'Aksesuar',
    sidebarHeadingTo: '/category/aksesuar-ve-canta',
    sidebarLinks: [
      { label: 'Çantalar', to: '/category/aksesuar-ve-canta?search=Çanta', query: 'Çanta' },
      { label: 'Şapka ve Bereler', to: '/category/aksesuar-ve-canta?search=Şapka', query: 'Şapka' },
      { label: 'Çoraplar', to: '/category/aksesuar-ve-canta?search=Çorap', query: 'Çorap' },
    ],
  },
}

export function getCategoryContext(slug: string): CategoryContext | null {
  return CATEGORY_MAP[slug] ?? null
}

export function isVirtualParentSlug(slug: string): boolean {
  return slug === 'erkek' || slug === 'kadin' || slug === 'cocuk'
}
