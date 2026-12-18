<template>
  <div class="flex min-h-screen flex-col bg-white text-neutral-950">
    <OrganismHeader />
    <main class="flex-1">
      <slot />
    </main>
    <OrganismFooter />
    <OrganismMiniCart />
    <OrganismMobileMenu />
    <OrganismModals />
    <OrganismToastContainer />
  </div>
</template>
