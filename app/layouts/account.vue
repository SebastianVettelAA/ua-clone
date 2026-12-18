<script setup lang="ts">
const { logout } = useAuth()
const route = useRoute()

const menuItems = [
  { label: 'Profilim', to: '/account/profile' },
  { label: 'Siparişlerim', to: '/account/orders' },
  { label: 'Adreslerim', to: '/account/addresses' },
  { label: 'Favorilerim', to: '/account/favorites' },
  { label: 'Yorumlarım', to: '/account/reviews' },
]

async function handleLogout(): Promise<void> {
  await logout()
  void navigateTo('/')
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-neutral-950">
    <OrganismHeader />
    <main class="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-8 px-4 py-8 md:grid-cols-4 lg:px-6">
      <aside class="space-y-1 border-b border-neutral-200 pb-6 md:border-b-0 md:border-r md:pr-6">
        <h2 class="mb-4 text-xs font-black uppercase tracking-wider text-neutral-500">Hesabım</h2>
        <NuxtLink
          v-for="item in menuItems"
          :key="item.to"
          :to="item.to"
          class="block px-3 py-2 text-sm font-semibold transition-colors"
          :class="
            route.path.startsWith(item.to)
              ? 'bg-neutral-950 text-white'
              : 'text-neutral-700 hover:bg-neutral-100'
          "
        >
          {{ item.label }}
        </NuxtLink>
        <button
          type="button"
          class="mt-4 block w-full px-3 py-2 text-left text-sm font-semibold text-red-700 hover:bg-red-50"
          @click="handleLogout"
        >
          Çıkış Yap
        </button>
      </aside>
      <section class="md:col-span-3">
        <slot />
      </section>
    </main>
    <OrganismFooter />
    <OrganismMiniCart />
    <OrganismMobileMenu />
    <OrganismModals />
    <OrganismToastContainer />
  </div>
</template>
