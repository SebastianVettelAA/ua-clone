<script setup lang="ts">
import type { SearchSuggestion } from '~/types'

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

const navLinks = [
  { label: 'Erkek', to: '/category/erkek-ayakkabi' },
  { label: 'Kadın', to: '/category/kadin-ayakkabi' },
  { label: 'Çocuk', to: '/category/cocuk-ayakkabi' },
  { label: 'Koleksiyonlar', to: '/collection/ua-hovr' },
  { label: 'Outlet', to: '/outlet', highlight: true },
  { label: 'Mağazalar', to: '/stores' },
]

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

function onSearchSubmit(query: string): void {
  const term = query || searchQuery.value.trim()
  if (!term) return
  showSuggestions.value = false
  void navigateTo({ path: '/search', query: { q: term } })
}

function onAccountClick(): void {
  if (authStore.isAuthenticated) {
    void navigateTo('/account/profile')
  } else {
    uiStore.openLoginModal()
  }
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-neutral-200 bg-white">
    <div class="bg-neutral-950 px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-white">
      2.500 TL ve üzeri siparişlerde ücretsiz standart kargo · 14 gün koşulsuz iade
    </div>

    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:px-6">
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="p-1.5 text-neutral-900 lg:hidden"
          aria-label="Menüyü aç"
          @click="uiStore.toggleMobileMenu()"
        >
          <AtomIcon name="menu" :size="22" />
        </button>
        <NuxtLink to="/" class="shrink-0">
          <AtomLogo />
        </NuxtLink>
      </div>

      <nav class="hidden items-center gap-6 lg:flex" aria-label="Ana menü">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="text-xs font-bold uppercase tracking-wider transition-colors hover:text-neutral-600"
          :class="link.highlight ? 'text-red-700 hover:text-red-800' : 'text-neutral-900'"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="relative hidden w-64 max-w-xs flex-1 md:block">
        <MoleculeSearchBar
          v-model="searchQuery"
          :loading="isSearching"
          @focus="showSuggestions = true"
          @submit="onSearchSubmit"
        />
        <div
          v-if="showSuggestions && suggestions.length > 0"
          class="absolute left-0 right-0 top-full z-50 mt-1 border border-neutral-200 bg-white shadow-lg"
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
      </div>

      <div class="flex items-center gap-2">
        <NuxtLink
          to="/account/favorites"
          aria-label="Favorilerim"
          class="relative p-2 text-neutral-900 hover:bg-neutral-100"
        >
          <AtomIcon name="heart" :size="20" />
          <span
            v-if="favoritesStore.count > 0"
            class="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-neutral-950 px-1 text-[10px] font-bold text-white"
          >
            {{ favoritesStore.count }}
          </span>
        </NuxtLink>

        <button
          type="button"
          :aria-label="authStore.isAuthenticated ? 'Hesabım' : 'Giriş Yap'"
          class="flex items-center gap-1.5 p-2 text-neutral-900 hover:bg-neutral-100"
          @click="onAccountClick"
        >
          <AtomIcon name="user" :size="20" />
        </button>

        <button
          type="button"
          aria-label="Sepetim"
          class="relative p-2 text-neutral-900 hover:bg-neutral-100"
          @click="uiStore.openMiniCart()"
        >
          <AtomIcon name="cart" :size="20" />
          <span
            v-if="cartStore.totalCount > 0"
            class="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-700 px-1 text-[10px] font-bold text-white"
          >
            {{ cartStore.totalCount }}
          </span>
        </button>
      </div>
    </div>
  </header>
</template>
