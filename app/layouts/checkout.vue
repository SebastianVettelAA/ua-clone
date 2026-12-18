<template>
  <div class="flex min-h-screen flex-col bg-neutral-50 text-neutral-950">
    <header class="border-b border-neutral-200 bg-white">
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <NuxtLink to="/">
          <AtomLogo />
        </NuxtLink>
        <div class="flex items-center gap-2 text-xs font-semibold text-emerald-700">
          <AtomIcon name="shield" :size="16" />
          <span>Güvenli Ödeme (Simülasyon)</span>
        </div>
      </div>
    </header>
    <main class="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <slot />
    </main>
    <OrganismToastContainer />
  </div>
</template>
