<script setup lang="ts">
import type { SearchSuggestion } from '~/types'

interface MegaMenuLink {
  label: string
  to: string
}

interface MegaMenuColumn {
  heading: string
  links: MegaMenuLink[]
}

interface MegaMenuVisualCard {
  title: string
  subtitle: string
  badge: string
  monogram: string
  to: string
  gradientClass: string
  accentClass: string
}

interface MegaMenuItem {
  key: string
  label: string
  to: string
  isNew?: boolean
  isOutlet?: boolean
  layout?: 'cards' | 'columns'
  visualCards?: MegaMenuVisualCard[]
  featuredCard?: {
    title: string
    caption: string
    monogram: string
    to: string
    gradientClass: string
  }
  columns?: MegaMenuColumn[]
}

const route = useRoute()
const uiStore = useUiStore()
const authStore = useAuthStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const { fetchSearchSuggestions } = useProducts()

const searchQuery = ref('')
const debouncedQuery = useDebounce(searchQuery, 300)
const suggestions = ref<SearchSuggestion[]>([])
const isSearching = ref(false)
const showSuggestions = ref(false)

const activeMenuKey = ref<string | null>(null)
let closeTimer: ReturnType<typeof setTimeout> | null = null

const menuItems: MegaMenuItem[] = [
  {
    key: 'yeni',
    label: 'YENİ',
    to: '/search?sort=newest',
    isNew: true,
    layout: 'cards',
    visualCards: [
      {
        title: 'ERKEK ÜRÜNLERİ',
        subtitle: 'Yeni sezon antrenman ve koşu serisi',
        badge: 'YENİ SEZON',
        monogram: 'ER',
        to: '/category/erkek',
        gradientClass: 'from-neutral-900 via-neutral-800 to-stone-700',
        accentClass: 'bg-orange-500',
      },
      {
        title: 'KADIN ÜRÜNLERİ',
        subtitle: 'Esnek kumaşlar ve performans silüetleri',
        badge: 'ÖNE ÇIKAN',
        monogram: 'KD',
        to: '/category/kadin',
        gradientClass: 'from-sky-900 via-slate-800 to-neutral-900',
        accentClass: 'bg-sky-400',
      },
      {
        title: 'ÇOCUK ÜRÜNLERİ',
        subtitle: 'Hareket özgürlüğü sunan günlük parçalar',
        badge: 'YENİ GELEN',
        monogram: 'ÇC',
        to: '/category/cocuk',
        gradientClass: 'from-zinc-900 via-emerald-950 to-neutral-900',
        accentClass: 'bg-emerald-400',
      },
    ],
  },
  {
    key: 'erkek',
    label: 'Erkek',
    to: '/category/erkek',
    layout: 'columns',
    featuredCard: {
      title: 'ERKEK',
      caption: 'Erkek Tüm Ürünler',
      monogram: 'ER',
      to: '/category/erkek',
      gradientClass: 'from-neutral-950 via-neutral-800 to-neutral-700',
    },
    columns: [
      {
        heading: 'ÜST GİYİM',
        links: [
          { label: 'Tişörtler', to: '/category/erkek-ust-giyim?search=Tişört' },
          { label: 'Sweat ve Kapüşonlular', to: '/category/erkek-ust-giyim?search=Sweat' },
          { label: 'Atletler', to: '/category/erkek-ust-giyim?search=Atlet' },
        ],
      },
      {
        heading: 'ALT GİYİM',
        links: [
          { label: 'Jogger Eşofman Altları', to: '/category/erkek-alt-giyim?search=Jogger' },
          { label: 'Pantolonlar', to: '/category/erkek-alt-giyim?search=Pantolon' },
          { label: 'Taytlar', to: '/category/erkek-alt-giyim?search=Tayt' },
          { label: 'Şortlar', to: '/category/erkek-alt-giyim?search=Şort' },
        ],
      },
      {
        heading: 'AYAKKABI',
        links: [
          { label: 'Koşu', to: '/category/erkek-ayakkabi?sport=running' },
          { label: 'Antrenman', to: '/category/erkek-ayakkabi?sport=training' },
          { label: 'Günlük', to: '/category/erkek-ayakkabi?sport=sportstyle' },
        ],
      },
      {
        heading: 'AKSESUAR',
        links: [
          { label: 'Çantalar', to: '/category/aksesuar-ve-canta?search=Çanta' },
          { label: 'Şapka ve Bereler', to: '/category/aksesuar-ve-canta?search=Şapka' },
          { label: 'Çoraplar', to: '/category/aksesuar-ve-canta?search=Çorap' },
        ],
      },
      {
        heading: 'KOLEKSİYON',
        links: [
          { label: 'UA HOVR', to: '/collection/ua-hovr' },
          { label: 'UA Charged', to: '/collection/ua-charged' },
          { label: 'HeatGear', to: '/collection/heatgear' },
          { label: 'ColdGear', to: '/collection/coldgear' },
          { label: 'Project Rock', to: '/collection/project-rock' },
          { label: 'Unstoppable', to: '/collection/unstoppable' },
        ],
      },
    ],
  },
  {
    key: 'kadin',
    label: 'Kadın',
    to: '/category/kadin',
    layout: 'columns',
    featuredCard: {
      title: 'KADIN',
      caption: 'Kadın Tüm Ürünler',
      monogram: 'KD',
      to: '/category/kadin',
      gradientClass: 'from-stone-900 via-amber-950 to-neutral-900',
    },
    columns: [
      {
        heading: 'ÜST GİYİM',
        links: [
          { label: 'Tişörtler', to: '/category/kadin-ust-giyim?search=Tişört' },
          { label: 'Sweat ve Kapüşonlular', to: '/category/kadin-ust-giyim?search=Sweat' },
          { label: 'Atletler', to: '/category/kadin-ust-giyim?search=Atlet' },
          { label: 'Mont ve Ceket', to: '/category/kadin-mont-ve-ceket' },
        ],
      },
      {
        heading: 'ALT GİYİM',
        links: [
          { label: 'Taytlar', to: '/category/kadin-tayt-ve-alt?search=Tayt' },
          { label: 'Şortlar', to: '/category/kadin-tayt-ve-alt?search=Şort' },
          { label: 'Eşofman Altları', to: '/category/kadin-tayt-ve-alt?search=Eşofman' },
        ],
      },
      {
        heading: 'AYAKKABI',
        links: [
          { label: 'Koşu', to: '/category/kadin-ayakkabi?sport=running' },
          { label: 'Antrenman', to: '/category/kadin-ayakkabi?sport=training' },
          { label: 'Günlük', to: '/category/kadin-ayakkabi?sport=sportstyle' },
        ],
      },
      {
        heading: 'AKSESUAR',
        links: [
          { label: 'Çantalar', to: '/category/aksesuar-ve-canta?search=Çanta' },
          { label: 'Şapka ve Bereler', to: '/category/aksesuar-ve-canta?search=Şapka' },
          { label: 'Çoraplar', to: '/category/aksesuar-ve-canta?search=Çorap' },
        ],
      },
      {
        heading: 'KOLEKSİYON',
        links: [
          { label: 'UA HOVR', to: '/collection/ua-hovr' },
          { label: 'UA Flow', to: '/collection/ua-flow' },
          { label: 'HeatGear', to: '/collection/heatgear' },
          { label: 'ColdGear', to: '/collection/coldgear' },
          { label: 'Unstoppable', to: '/collection/unstoppable' },
        ],
      },
    ],
  },
  {
    key: 'cocuk',
    label: 'Çocuk',
    to: '/category/cocuk',
    layout: 'columns',
    featuredCard: {
      title: 'ÇOCUK',
      caption: 'Çocuk Tüm Ürünler',
      monogram: 'ÇC',
      to: '/category/cocuk',
      gradientClass: 'from-slate-950 via-blue-950 to-neutral-900',
    },
    columns: [
      {
        heading: 'GİYİM',
        links: [
          { label: 'Tişörtler', to: '/category/cocuk-giyim?search=Tişört' },
          { label: 'Şortlar', to: '/category/cocuk-giyim?search=Şort' },
          { label: 'Eşofman', to: '/category/cocuk-giyim?search=Eşofman' },
        ],
      },
      {
        heading: 'AYAKKABI',
        links: [
          { label: 'Koşu', to: '/category/cocuk-ayakkabi?sport=running' },
          { label: 'Basketbol', to: '/category/cocuk-ayakkabi?sport=basketball' },
          { label: 'Günlük', to: '/category/cocuk-ayakkabi?sport=sportstyle' },
        ],
      },
      {
        heading: 'AKSESUAR',
        links: [
          { label: 'Çantalar', to: '/category/aksesuar-ve-canta?search=Çanta' },
          { label: 'Şapka ve Bereler', to: '/category/aksesuar-ve-canta?search=Şapka' },
          { label: 'Çoraplar', to: '/category/aksesuar-ve-canta?search=Çorap' },
        ],
      },
    ],
  },
  {
    key: 'aksesuar',
    label: 'Aksesuar',
    to: '/category/aksesuar-ve-canta',
    layout: 'columns',
    featuredCard: {
      title: 'AKSESUAR',
      caption: 'Tüm Aksesuarlar',
      monogram: 'AK',
      to: '/category/aksesuar-ve-canta',
      gradientClass: 'from-neutral-900 via-zinc-800 to-neutral-950',
    },
    columns: [
      {
        heading: 'ÇANTA & TAŞIMA',
        links: [
          { label: 'Sırt Çantaları', to: '/category/aksesuar-ve-canta?search=Sırt' },
          { label: 'Spor Çantaları', to: '/category/aksesuar-ve-canta?search=Çanta' },
        ],
      },
      {
        heading: 'GİYİM AKSESUARLARI',
        links: [
          { label: 'Şapka ve Bereler', to: '/category/aksesuar-ve-canta?search=Şapka' },
          { label: 'Çoraplar', to: '/category/aksesuar-ve-canta?search=Çorap' },
        ],
      },
      {
        heading: 'EKİPMAN',
        links: [
          { label: 'Su Şişeleri', to: '/category/aksesuar-ve-canta?search=Matara' },
          { label: 'Tüm Aksesuarlar', to: '/category/aksesuar-ve-canta' },
        ],
      },
    ],
  },
  {
    key: 'ayakkabi',
    label: 'Ayakkabı',
    to: '/category/erkek-ayakkabi',
    layout: 'columns',
    featuredCard: {
      title: 'AYAKKABI',
      caption: 'Tüm Ayakkabılar',
      monogram: 'AY',
      to: '/category/erkek-ayakkabi',
      gradientClass: 'from-neutral-950 via-red-950 to-neutral-900',
    },
    columns: [
      {
        heading: 'KATEGORİYE GÖRE',
        links: [
          { label: 'Erkek Ayakkabı', to: '/category/erkek-ayakkabi' },
          { label: 'Kadın Ayakkabı', to: '/category/kadin-ayakkabi' },
          { label: 'Çocuk Ayakkabı', to: '/category/cocuk-ayakkabi' },
        ],
      },
      {
        heading: 'KOLEKSİYON',
        links: [
          { label: 'UA HOVR', to: '/collection/ua-hovr' },
          { label: 'UA Charged', to: '/collection/ua-charged' },
          { label: 'UA Flow', to: '/collection/ua-flow' },
          { label: 'Curry Brand', to: '/collection/curry-brand' },
        ],
      },
    ],
  },
  {
    key: 'outlet',
    label: 'OUTLET',
    to: '/outlet',
    isOutlet: true,
  },
]

const activeMenu = computed<MegaMenuItem | null>(() => {
  if (!activeMenuKey.value) return null
  return menuItems.find((item) => item.key === activeMenuKey.value && !item.isOutlet) ?? null
})

function cancelCloseTimer(): void {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
}

function openMenu(key: string): void {
  cancelCloseTimer()
  const target = menuItems.find((item) => item.key === key)
  if (!target || target.isOutlet) {
    activeMenuKey.value = null
    return
  }
  showSuggestions.value = false
  activeMenuKey.value = key
}

function scheduleClose(): void {
  cancelCloseTimer()
  closeTimer = setTimeout(() => {
    activeMenuKey.value = null
  }, 110)
}

function closeMenu(): void {
  cancelCloseTimer()
  activeMenuKey.value = null
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    closeMenu()
    showSuggestions.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  cancelCloseTimer()
  window.removeEventListener('keydown', onKeydown)
})

watch(() => route.fullPath, () => {
  closeMenu()
  showSuggestions.value = false
})

watch(debouncedQuery, async (q) => {
  if (q.trim().length < 2) {
    suggestions.value = []
    return
  }
  isSearching.value = true
  try {
    suggestions.value = await fetchSearchSuggestions(q)
  } catch {
    suggestions.value = []
  } finally {
    isSearching.value = false
  }
})

function onSearchSubmit(): void {
  const term = searchQuery.value.trim()
  if (!term) return
  showSuggestions.value = false
  closeMenu()
  void navigateTo({ path: '/search', query: { q: term } })
}

function onAccountClick(): void {
  closeMenu()
  if (authStore.isAuthenticated) {
    void navigateTo('/account/profile')
  } else {
    uiStore.openLoginModal()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-150 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="activeMenu"
        class="fixed inset-0 z-30 bg-black/55"
        aria-hidden="true"
        @mouseenter="closeMenu"
        @click="closeMenu"
      />
    </Transition>
  </Teleport>

  <header
    class="sticky top-0 z-40 w-full bg-neutral-950 text-white"
    @mouseleave="scheduleClose"
  >
    <div class="border-b border-neutral-800/90 bg-neutral-950">
      <div class="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 text-[10px] font-medium tracking-wide text-neutral-300 lg:px-6">
        <div class="hidden items-center gap-4 sm:flex">
          <NuxtLink to="/faq" class="transition-colors hover:text-white" @click="closeMenu">
            YARDIM
          </NuxtLink>
          <span class="rounded bg-neutral-800 px-1.5 py-0.5 text-[9px] font-semibold text-neutral-100">
            TR
          </span>
          <NuxtLink to="/account/orders" class="transition-colors hover:text-white" @click="closeMenu">
            SİPARİŞ SORGULAMA
          </NuxtLink>
        </div>

        <p class="mx-auto truncate text-center text-[10px] font-semibold text-orange-400 sm:mx-0">
          Ücretsiz Kargo &amp; Peşin Fiyatına 6 Taksit
        </p>

        <div class="hidden items-center gap-2 sm:flex">
          <template v-if="authStore.isAuthenticated">
            <NuxtLink to="/account/profile" class="transition-colors hover:text-white" @click="closeMenu">
              HESABIM
            </NuxtLink>
          </template>
          <template v-else>
            <NuxtLink to="/register" class="transition-colors hover:text-white" @click="closeMenu">
              KAYIT OL
            </NuxtLink>
            <span class="text-neutral-600">|</span>
            <button
              type="button"
              class="transition-colors hover:text-white"
              @click="onAccountClick"
            >
              GİRİŞ YAP
            </button>
          </template>
        </div>
      </div>
    </div>

    <div class="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 lg:px-6">
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="p-1.5 text-white lg:hidden"
          aria-label="Menüyü aç"
          @click="uiStore.toggleMobileMenu()"
        >
          <AtomIcon name="menu" :size="22" />
        </button>
        <NuxtLink to="/" class="shrink-0 brightness-0 invert" @click="closeMenu">
          <AtomLogo />
        </NuxtLink>
      </div>

      <nav class="hidden h-full items-center gap-7 lg:flex" aria-label="Ana menü">
        <div
          v-for="item in menuItems"
          :key="item.key"
          class="flex h-full items-center"
          @mouseenter="openMenu(item.key)"
        >
          <NuxtLink
            :to="item.to"
            class="flex h-full items-center gap-1 border-b-2 text-[13px] font-semibold tracking-wide transition-colors"
            :class="[
              item.isOutlet
                ? 'border-transparent text-orange-500 hover:text-orange-400'
                : activeMenuKey === item.key
                  ? 'border-white text-white'
                  : 'border-transparent text-neutral-100 hover:text-white',
            ]"
            @click="closeMenu"
          >
            <span>{{ item.label }}</span>
            <span
              v-if="item.isNew"
              class="inline-block h-2 w-2 rounded-full bg-orange-500"
              aria-hidden="true"
            />
          </NuxtLink>
        </div>
      </nav>

      <div class="flex items-center gap-3">
        <form
          class="relative hidden w-44 items-center border-b border-neutral-500 pb-1 transition-colors focus-within:border-white md:flex lg:w-52"
          @submit.prevent="onSearchSubmit"
        >
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Ara"
            aria-label="Ürün ara"
            class="w-full bg-transparent pr-6 text-xs text-white placeholder-neutral-400 focus:outline-none"
            @focus="showSuggestions = true; closeMenu()"
          >
          <button
            type="submit"
            class="absolute right-0 text-neutral-200 transition-colors hover:text-white"
            aria-label="Ara"
          >
            <AtomIcon name="search" :size="15" />
          </button>

          <div
            v-if="showSuggestions && suggestions.length > 0"
            class="absolute left-0 right-0 top-full z-50 mt-2 border border-neutral-200 bg-white text-neutral-900 shadow-xl"
            @mouseleave="showSuggestions = false"
          >
            <NuxtLink
              v-for="item in suggestions"
              :key="`${item.type}-${item.url}`"
              :to="item.url"
              class="flex items-center justify-between gap-2 px-3 py-2 text-xs hover:bg-neutral-50"
              @click="showSuggestions = false"
            >
              <span class="truncate font-medium text-neutral-900">{{ item.label }}</span>
              <span class="shrink-0 text-[10px] uppercase text-neutral-400">
                {{ item.type === 'product' ? 'Ürün' : item.type === 'category' ? 'Kategori' : 'Seri' }}
              </span>
            </NuxtLink>
          </div>
        </form>

        <NuxtLink
          to="/account/favorites"
          aria-label="Favorilerim"
          class="relative p-1.5 text-white transition-colors hover:text-neutral-300"
          @click="closeMenu"
        >
          <AtomIcon name="heart" :size="19" />
          <span
            v-if="favoritesStore.count > 0"
            class="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-neutral-950"
          >
            {{ favoritesStore.count }}
          </span>
        </NuxtLink>

        <button
          type="button"
          aria-label="Sepetim"
          class="relative p-1.5 text-white transition-colors hover:text-neutral-300"
          @click="closeMenu(); uiStore.openMiniCart()"
        >
          <AtomIcon name="cart" :size="19" />
          <span
            v-if="cartStore.totalCount > 0"
            class="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white"
          >
            {{ cartStore.totalCount }}
          </span>
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div
        v-if="activeMenu"
        class="absolute left-0 right-0 top-full z-50 border-t border-neutral-200 bg-white text-neutral-900 shadow-2xl"
        @mouseenter="cancelCloseTimer"
        @mouseleave="scheduleClose"
      >
        <div
          v-if="activeMenu.layout === 'cards' && activeMenu.visualCards"
          class="mx-auto max-w-7xl px-6 py-10 lg:px-10"
        >
          <div class="grid grid-cols-3 gap-8">
            <NuxtLink
              v-for="card in activeMenu.visualCards"
              :key="card.title"
              :to="card.to"
              class="group block"
              @click="closeMenu"
            >
              <h3 class="mb-3 text-xs font-extrabold uppercase tracking-wider text-neutral-950">
                {{ card.title }}
              </h3>
              <div
                class="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-gradient-to-br p-6 transition-transform duration-300 group-hover:scale-[1.015]"
                :class="card.gradientClass"
              >
                <div class="flex items-center justify-between">
                  <span
                    class="px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-neutral-950"
                    :class="card.accentClass"
                  >
                    {{ card.badge }}
                  </span>
                  <span class="text-xs font-bold tracking-widest text-white/40">AP</span>
                </div>

                <div class="pointer-events-none select-none text-7xl font-black tracking-tighter text-white/10">
                  {{ card.monogram }}
                </div>

                <div class="flex items-end justify-between gap-2">
                  <p class="max-w-[80%] text-sm font-semibold leading-snug text-white">
                    {{ card.subtitle }}
                  </p>
                  <span class="text-xs font-bold text-white/80 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </NuxtLink>
          </div>
        </div>

        <div
          v-else-if="activeMenu.layout === 'columns' && activeMenu.featuredCard && activeMenu.columns"
          class="mx-auto max-w-7xl px-6 py-9 lg:px-10"
        >
          <div class="flex items-start gap-12">
            <NuxtLink
              :to="activeMenu.featuredCard.to"
              class="group w-56 shrink-0"
              @click="closeMenu"
            >
              <div
                class="relative flex aspect-square w-full flex-col justify-between overflow-hidden bg-gradient-to-br p-5 transition-transform duration-300 group-hover:scale-[1.02]"
                :class="activeMenu.featuredCard.gradientClass"
              >
                <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                  KOLEKSİYON
                </span>
                <span class="pointer-events-none select-none text-6xl font-black tracking-tighter text-white/15">
                  {{ activeMenu.featuredCard.monogram }}
                </span>
                <span class="text-lg font-extrabold tracking-tight text-white">
                  {{ activeMenu.featuredCard.title }}
                </span>
              </div>
              <p class="mt-3 text-xs font-bold text-neutral-950 group-hover:underline">
                {{ activeMenu.featuredCard.caption }}
              </p>
            </NuxtLink>

            <div class="grid flex-1 grid-cols-2 gap-x-8 gap-y-6 xl:grid-cols-5">
              <div v-for="column in activeMenu.columns" :key="column.heading">
                <h4 class="mb-3 text-xs font-extrabold uppercase tracking-wider text-neutral-950">
                  {{ column.heading }}
                </h4>
                <ul class="space-y-2">
                  <li v-for="link in column.links" :key="link.label">
                    <NuxtLink
                      :to="link.to"
                      class="block text-xs text-neutral-600 transition-colors hover:text-neutral-950 hover:underline"
                      @click="closeMenu"
                    >
                      {{ link.label }}
                    </NuxtLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>
