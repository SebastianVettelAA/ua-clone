<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-neutral-100 px-4 py-10">
    <NuxtLink to="/" class="mb-8">
      <AtomLogo />
    </NuxtLink>
    <main class="w-full max-w-md border border-neutral-200 bg-white p-8 shadow-sm">
      <slot />
    </main>
    <OrganismToastContainer />
  </div>
</template>
