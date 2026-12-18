<script setup lang="ts">
const uiStore = useUiStore()
const searchQuery = ref('')

const links = [
  { label: 'Erkek Ayakkabı', to: '/category/erkek-ayakkabi' },
  { label: 'Erkek Üst Giyim', to: '/category/erkek-ust-giyim' },
  { label: 'Kadın Ayakkabı', to: '/category/kadin-ayakkabi' },
  { label: 'Kadın Tayt ve Alt', to: '/category/kadin-tayt-ve-alt' },
  { label: 'Çocuk Ayakkabı', to: '/category/cocuk-ayakkabi' },
  { label: 'Aksesuar ve Çanta', to: '/category/aksesuar-ve-canta' },
  { label: 'UA HOVR Koleksiyonu', to: '/collection/ua-hovr' },
  { label: 'Outlet', to: '/outlet' },
  { label: 'Mağazalar', to: '/stores' },
]

function onSearch(q: string): void {
  if (!q) return
  uiStore.closeMobileMenu()
  void navigateTo({ path: '/search', query: { q } })
}
</script>

<template>
  <Teleport to="body">
    <div v-if="uiStore.isMobileMenuOpen" class="fixed inset-0 z-50 flex lg:hidden">
      <div class="fixed inset-0 bg-black/50" @click="uiStore.closeMobileMenu()" />
      <aside class="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
        <div class="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <AtomLogo />
          <button type="button" aria-label="Menüyü kapat" @click="uiStore.closeMobileMenu()">
            <AtomIcon name="close" :size="20" />
          </button>
        </div>
        <div class="p-4">
          <MoleculeSearchBar v-model="searchQuery" @submit="onSearch" />
        </div>
        <nav class="flex-1 overflow-y-auto px-4 pb-6">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="flex items-center justify-between border-b border-neutral-100 py-3 text-sm font-semibold text-neutral-900"
            @click="uiStore.closeMobileMenu()"
          >
            <span>{{ link.label }}</span>
            <AtomIcon name="chevron-right" :size="16" class="text-neutral-400" />
          </NuxtLink>
        </nav>
      </aside>
    </div>
  </Teleport>
</template>
