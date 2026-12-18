<script setup lang="ts">
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const { initAuthListener } = useAuth()

onMounted(() => {
  cartStore.loadLocal()
  favoritesStore.loadLocal()
  void initAuthListener()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
